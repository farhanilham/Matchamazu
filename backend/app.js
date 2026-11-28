require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const db = require('./db');

// API menampilkan semua pesanan
app.get('/api/orders', (req, res) => {
    const sql = `
        SELECT
            orders.id,
            orders.user_id,
            orders.total_price,
            orders.status,
            orders.created_at
        FROM orders
        ORDER BY orders.created_at DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error('Gagal mengambil pesanan:', err);

            return res.status(500).json({
                success: false,
                message: 'Gagal mengambil data pesanan'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data pesanan berhasil diambil',
            data: results
        });
    });
});


// API menampilkan detail satu pesanan
app.get('/api/orders/:id', (req, res) => {
    const orderId = Number(req.params.id);

    // Validasi ID pesanan
    if (!Number.isInteger(orderId) || orderId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'ID pesanan tidak valid'
        });
    }

    const sql = `
        SELECT
            orders.id AS order_id,
            orders.user_id,
            orders.total_price,
            orders.status,
            orders.created_at,
            order_details.id AS detail_id,
            order_details.product_id,
            products.name AS product_name,
            order_details.quantity,
            order_details.price
        FROM orders
        LEFT JOIN order_details
            ON orders.id = order_details.order_id
        LEFT JOIN products
            ON order_details.product_id = products.id
        WHERE orders.id = ?
    `;

    db.query(sql, [orderId], (err, results) => {
        if (err) {
            console.error('Gagal mengambil detail pesanan:', err);

            return res.status(500).json({
                success: false,
                message: 'Gagal mengambil detail pesanan'
            });
        }

        // Periksa apakah pesanan ditemukan
        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Pesanan tidak ditemukan'
            });
        }

        // Susun data pesanan dan detail produknya
        const order = {
            order_id: results[0].order_id,
            user_id: results[0].user_id,
            total_price: results[0].total_price,
            status: results[0].status,
            created_at: results[0].created_at,
            items: results
                .filter(item => item.detail_id !== null)
                .map(item => ({
                    detail_id: item.detail_id,
                    product_id: item.product_id,
                    product_name: item.product_name,
                    quantity: item.quantity,
                    price: item.price
                }))
        };

        return res.status(200).json({
            success: true,
            message: 'Detail pesanan berhasil diambil',
            data: order
        });
    });
});

// API menambahkan pesanan baru
app.post('/api/orders', async (req, res) => {
    const { user_id, items } = req.body;

    // Validasi input
    if (
        !Number.isInteger(Number(user_id)) ||
        Number(user_id) <= 0 ||
        !Array.isArray(items) ||
        items.length === 0
    ) {
        return res.status(400).json({
            success: false,
            message: 'user_id dan daftar items wajib diisi dengan benar'
        });
    }

    for (const item of items) {
        if (
            !Number.isInteger(Number(item.product_id)) ||
            Number(item.product_id) <= 0 ||
            !Number.isInteger(Number(item.quantity)) ||
            Number(item.quantity) <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Setiap produk harus memiliki product_id dan quantity yang valid'
            });
        }
    }

    // Membuat helper agar query MySQL bisa menggunakan async/await
    const query = (sql, values = []) => {
        return new Promise((resolve, reject) => {
            db.query(sql, values, (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
    };

    try {
        // Mulai transaksi database
        await new Promise((resolve, reject) => {
            db.beginTransaction(err => {
                if (err) reject(err);
                else resolve();
            });
        });

        // Periksa apakah user tersedia
        const users = await query(
            'SELECT id FROM users WHERE id = ?',
            [Number(user_id)]
        );

        if (users.length === 0) {
            const error = new Error('Pengguna tidak ditemukan');
            error.statusCode = 404;
            throw error;
        }

        let total_price = 0;
        const orderItems = [];

        // Ambil harga produk langsung dari database
        for (const item of items) {
            const products = await query(
                'SELECT id, price FROM products WHERE id = ?',
                [Number(item.product_id)]
            );

            if (products.length === 0) {
                const error = new Error(
                    `Produk dengan ID ${item.product_id} tidak ditemukan`
                );
                error.statusCode = 404;
                throw error;
            }

            const price = Number(products[0].price);
            const quantity = Number(item.quantity);

            total_price += price * quantity;

            orderItems.push({
                product_id: products[0].id,
                quantity,
                price
            });
        }

        // Simpan data pesanan utama
        const orderResult = await query(
            `INSERT INTO orders (user_id, total_price, status)
             VALUES (?, ?, 'pending')`,
            [Number(user_id), total_price]
        );

        const order_id = orderResult.insertId;

        // Simpan detail setiap produk
        for (const item of orderItems) {
            await query(
                `INSERT INTO order_details
                 (order_id, product_id, quantity, price)
                 VALUES (?, ?, ?, ?)`,
                [
                    order_id,
                    item.product_id,
                    item.quantity,
                    item.price
                ]
            );
        }

        // Simpan transaksi jika semua query berhasil
        await new Promise((resolve, reject) => {
            db.commit(err => {
                if (err) reject(err);
                else resolve();
            });
        });

        return res.status(201).json({
            success: true,
            message: 'Pesanan berhasil dibuat',
            data: {
                order_id,
                user_id: Number(user_id),
                total_price,
                status: 'pending',
                items: orderItems
            }
        });

    } catch (err) {
        // Batalkan transaksi jika terjadi kesalahan
        db.rollback(() => {});

        console.error('Gagal membuat pesanan:', err);

        return res.status(err.statusCode || 500).json({
            success: false,
            message: err.statusCode
                ? err.message
                : 'Gagal membuat pesanan'
        });
    }
});


// API mengedit pesanan
app.put('/api/orders/:id', async (req, res) => {
    const orderId = Number(req.params.id);
    const { items } = req.body;

    // Validasi ID pesanan
    if (!Number.isInteger(orderId) || orderId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'ID pesanan tidak valid'
        });
    }

    // Validasi daftar produk
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Daftar items wajib diisi'
        });
    }

    for (const item of items) {
        if (
            !Number.isInteger(Number(item.product_id)) ||
            Number(item.product_id) <= 0 ||
            !Number.isInteger(Number(item.quantity)) ||
            Number(item.quantity) <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Setiap produk harus memiliki product_id dan quantity yang valid'
            });
        }
    }

    // Helper untuk menjalankan query MySQL
    const query = (sql, values = []) => {
        return new Promise((resolve, reject) => {
            db.query(sql, values, (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
    };

    try {
        // Mulai transaksi
        await new Promise((resolve, reject) => {
            db.beginTransaction(err => {
                if (err) reject(err);
                else resolve();
            });
        });

        // Periksa apakah pesanan tersedia
        const orders = await query(
            'SELECT id FROM orders WHERE id = ?',
            [orderId]
        );

        if (orders.length === 0) {
            const error = new Error('Pesanan tidak ditemukan');
            error.statusCode = 404;
            throw error;
        }

        let total_price = 0;
        const orderItems = [];

        // Ambil harga produk dari database
        for (const item of items) {
            const products = await query(
                'SELECT id, price FROM products WHERE id = ?',
                [Number(item.product_id)]
            );

            if (products.length === 0) {
                const error = new Error(
                    `Produk dengan ID ${item.product_id} tidak ditemukan`
                );
                error.statusCode = 404;
                throw error;
            }

            const price = Number(products[0].price);
            const quantity = Number(item.quantity);

            total_price += price * quantity;

            orderItems.push({
                product_id: products[0].id,
                quantity,
                price
            });
        }

        // Perbarui total harga pesanan
        await query(
            'UPDATE orders SET total_price = ? WHERE id = ?',
            [total_price, orderId]
        );

        // Hapus detail pesanan lama
        await query(
            'DELETE FROM order_details WHERE order_id = ?',
            [orderId]
        );

        // Simpan detail pesanan yang baru
        for (const item of orderItems) {
            await query(
                `INSERT INTO order_details
                 (order_id, product_id, quantity, price)
                 VALUES (?, ?, ?, ?)`,
                [
                    orderId,
                    item.product_id,
                    item.quantity,
                    item.price
                ]
            );
        }

        // Simpan transaksi
        await new Promise((resolve, reject) => {
            db.commit(err => {
                if (err) reject(err);
                else resolve();
            });
        });

        return res.status(200).json({
            success: true,
            message: 'Pesanan berhasil diperbarui',
            data: {
                order_id: orderId,
                total_price,
                items: orderItems
            }
        });

    } catch (err) {
        db.rollback(() => {});

        console.error('Gagal memperbarui pesanan:', err);

        return res.status(err.statusCode || 500).json({
            success: false,
            message: err.statusCode
                ? err.message
                : 'Gagal memperbarui pesanan'
        });
    }
});


// API mengubah status pesanan
app.patch('/api/orders/:id/status', (req, res) => {
    const orderId = Number(req.params.id);
    const { status } = req.body;

    // Status yang diperbolehkan
    const allowedStatus = [
        'pending',
        'processing',
        'completed',
        'cancelled'
    ];

    // Validasi ID pesanan
    if (!Number.isInteger(orderId) || orderId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'ID pesanan tidak valid'
        });
    }

    // Validasi status
    if (!allowedStatus.includes(status)) {
        return res.status(400).json({
            success: false,
            message: 'Status tidak valid'
        });
    }

    // Periksa apakah pesanan tersedia
    db.query(
        'SELECT id FROM orders WHERE id = ?',
        [orderId],
        (err, results) => {
            if (err) {
                console.error('Gagal memeriksa pesanan:', err);

                return res.status(500).json({
                    success: false,
                    message: 'Gagal memeriksa pesanan'
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Pesanan tidak ditemukan'
                });
            }

            // Perbarui status pesanan
            db.query(
                'UPDATE orders SET status = ? WHERE id = ?',
                [status, orderId],
                (err) => {
                    if (err) {
                        console.error('Gagal mengubah status:', err);

                        return res.status(500).json({
                            success: false,
                            message: 'Gagal mengubah status pesanan'
                        });
                    }

                    return res.status(200).json({
                        success: true,
                        message: 'Status pesanan berhasil diperbarui',
                        data: {
                            order_id: orderId,
                            status
                        }
                    });
                }
            );
        }
    );
});

// API menghapus pesanan
app.delete('/api/orders/:id', (req, res) => {
    const orderId = Number(req.params.id);

    // Validasi ID pesanan
    if (!Number.isInteger(orderId) || orderId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'ID pesanan tidak valid'
        });
    }

    // Periksa apakah pesanan tersedia
    db.query(
        'SELECT id FROM orders WHERE id = ?',
        [orderId],
        (err, results) => {
            if (err) {
                console.error('Gagal memeriksa pesanan:', err);

                return res.status(500).json({
                    success: false,
                    message: 'Gagal memeriksa pesanan'
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Pesanan tidak ditemukan'
                });
            }

            // Mulai transaksi penghapusan
            db.beginTransaction(err => {
                if (err) {
                    return res.status(500).json({
                        success: false,
                        message: 'Gagal memulai transaksi'
                    });
                }

                // Hapus detail pesanan terlebih dahulu
                db.query(
                    'DELETE FROM order_details WHERE order_id = ?',
                    [orderId],
                    err => {
                        if (err) {
                            return db.rollback(() => {
                                res.status(500).json({
                                    success: false,
                                    message: 'Gagal menghapus detail pesanan'
                                });
                            });
                        }

                        // Hapus pesanan utama
                        db.query(
                            'DELETE FROM orders WHERE id = ?',
                            [orderId],
                            err => {
                                if (err) {
                                    return db.rollback(() => {
                                        res.status(500).json({
                                            success: false,
                                            message: 'Gagal menghapus pesanan'
                                        });
                                    });
                                }

                                // Simpan transaksi
                                db.commit(err => {
                                    if (err) {
                                        return db.rollback(() => {
                                            res.status(500).json({
                                                success: false,
                                                message: 'Gagal menyimpan penghapusan pesanan'
                                            });
                                        });
                                    }

                                    return res.status(200).json({
                                        success: true,
                                        message: 'Pesanan berhasil dihapus',
                                        data: {
                                            order_id: orderId
                                        }
                                    });
                                });
                            }
                        );
                    }
                );
            });
        }
    );
});

// API menampilkan semua produk
app.get('/api/products', (req, res) => {
    const sql = 'SELECT * FROM products';

    db.query(sql, (err, results) => {
        if (err) {
            console.error('Gagal mengambil produk:', err);

            return res.status(500).json({
                success: false,
                message: 'Gagal mengambil data produk'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data produk berhasil diambil',
            data: results
        });
    });
});

// Endpoint utama
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend Matchamazu berhasil dijalankan!'
  });
});

// Endpoint tidak ditemukan
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan'
  });
});

module.exports = app;
