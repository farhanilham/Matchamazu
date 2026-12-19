
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const multer = require('multer');
const { v2: cloudinary } = require('cloudinary');

const app = express();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Konfigurasi upload gambar menggunakan memory storage
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Format gambar harus JPG, PNG, atau WEBP'));
    }
  },
});

// Helper untuk upload gambar ke Cloudinary
function uploadToCloudinary(fileBuffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'matchamazu/products',
        resource_type: 'image',
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result.secure_url);
        }
      }
    );

    stream.end(fileBuffer);
  });
}
const db = require('./db');
const authRoutes = require('./auth');


// Middleware utama
app.use(cors());
app.use(express.json());

// Pastikan JWT_SECRET tersedia
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET belum diatur di file .env');
}

// Routing autentikasi
app.use('/api/auth', authRoutes);

// Middleware verifikasi token
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Token tidak ditemukan',
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Token tidak valid atau kedaluwarsa',
      });
    }

    req.user = user;
    next();
  });
}

// Middleware khusus Admin
function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Akses hanya untuk Admin',
    });
  }

  next();
}

// Helper query MySQL
function query(sql, values = []) {
  return new Promise((resolve, reject) => {
    db.query(sql, values, (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
}

// ======================================
// API PRODUK
// ======================================

// Menampilkan semua produk
app.get('/api/products', (req, res) => {
  db.query('SELECT * FROM products WHERE is_active = 1', (err, results) => {
    if (err) {
      console.error('Gagal mengambil produk:', err);

      return res.status(500).json({
        success: false,
        message: 'Gagal mengambil data produk',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Data produk berhasil diambil',
      data: results,
    });
  });
});


// ======================================
// API KELOLA PRODUK - KHUSUS ADMIN
// ======================================


// Menambahkan produk
app.post(
  '/api/products',
  authenticateToken,
  requireAdmin,
  upload.single('image'),
  async (req, res) => {
    try {
      const { name, description, price, stock } = req.body;

      if (
        !name?.trim() ||
        !Number.isFinite(Number(price)) ||
        Number(price) <= 0 ||
        !Number.isInteger(Number(stock)) ||
        Number(stock) < 0
      ) {
        return res.status(400).json({
          success: false,
          message: 'Nama, harga, atau stok produk tidak valid',
        });
      }

      const image = req.file
  ? await uploadToCloudinary(req.file.buffer)
  : null;

      const result = await query(
        `INSERT INTO products
          (name, description, price, stock, image)
         VALUES (?, ?, ?, ?, ?)`,
        [
          name.trim(),
          description || '',
          Number(price),
          Number(stock),
          image,
        ]
      );

      return res.status(201).json({
        success: true,
        message: 'Produk berhasil ditambahkan',
        data: {
          id: result.insertId,
          image,
        },
      });
    } catch (err) {
      console.error('Gagal menambahkan produk:', err);

      return res.status(500).json({
        success: false,
        message: 'Gagal menambahkan produk',
      });
    }
  }
);



 // Mengedit produk
app.put(
  '/api/products/:id',
  authenticateToken,
  requireAdmin,
  upload.single('image'),
  async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { name, description, price, stock } = req.body;

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          message: 'ID produk tidak valid',
        });
      }

      if (
        !name?.trim() ||
        !Number.isFinite(Number(price)) ||
        Number(price) <= 0 ||
        !Number.isInteger(Number(stock)) ||
        Number(stock) < 0
      ) {
        return res.status(400).json({
          success: false,
          message: 'Data produk tidak valid',
        });
      }

      // Ambil foto produk yang lama
      const products = await query(
        'SELECT id, image FROM products WHERE id = ?',
        [id]
      );

      if (products.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Produk tidak ditemukan',
        });
      }

      // Gunakan foto baru jika diunggah,
      // jika tidak, pertahankan foto lama
      const image = req.file
  ? await uploadToCloudinary(req.file.buffer)
  : products[0].image;

      await query(
        `UPDATE products
         SET name = ?, description = ?, price = ?, stock = ?, image = ?
         WHERE id = ?`,
        [
          name.trim(),
          description || '',
          Number(price),
          Number(stock),
          image,
          id,
        ]
      );

      return res.status(200).json({
        success: true,
        message: 'Produk berhasil diperbarui',
      });
    } catch (err) {
      console.error('Gagal mengedit produk:', err);

      return res.status(500).json({
        success: false,
        message: 'Gagal mengedit produk',
      });
    }
  }
);

// Mengarsipkan produk yang sudah pernah digunakan dalam transaksi.
// Riwayat transaksi tetap utuh, tetapi produk tidak tampil di katalog.
app.patch(
  '/api/products/:id/archive',
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          message: 'ID produk tidak valid',
        });
      }

      const result = await query(
        'UPDATE products SET is_active = 0 WHERE id = ?',
        [id]
      );

      if (!result.affectedRows) {
        return res.status(404).json({
          success: false,
          message: 'Produk tidak ditemukan',
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Produk berhasil disembunyikan dari daftar produk. Riwayat transaksi tetap tersimpan.',
      });
    } catch (err) {
      console.error('Gagal mengarsipkan produk:', err);
      return res.status(500).json({
        success: false,
        message: 'Gagal menyembunyikan produk',
      });
    }
  }
);


// Menghapus produk
app.delete(
  '/api/products/:id',
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          message: 'ID produk tidak valid',
        });
      }

      const products = await query(
        'SELECT id FROM products WHERE id = ?',
        [id]
      );

      if (products.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Produk tidak ditemukan',
        });
      }

      const usedProducts = await query(
        'SELECT id FROM order_details WHERE product_id = ? LIMIT 1',
        [id]
      );

      if (usedProducts.length > 0) {
        return res.status(409).json({
          success: false,
          message: 'Produk sudah memiliki riwayat transaksi dan tidak dapat dihapus',
        });
      }

      await query('DELETE FROM products WHERE id = ?', [id]);

      return res.status(200).json({
        success: true,
        message: 'Produk berhasil dihapus',
      });
    } catch (err) {
      console.error('Gagal menghapus produk:', err);

      return res.status(500).json({
        success: false,
        message: 'Gagal menghapus produk',
      });
    }
  }
);


// ======================================
// API PESANAN
// ======================================


// Menampilkan pesanan beserta detail produk
// Admin: seluruh pesanan
// Kasir: pesanan miliknya sendiri
app.get(
  '/api/orders',
  authenticateToken,
  async (req, res) => {
    try {
      let sql = `
        SELECT
          orders.id,
          orders.user_id,
          users.name AS cashier_name,
          orders.total_price,
          orders.status,
          orders.created_at,
          orders.tingkat,
          orders.metode_pembayaran,

          order_details.id AS detail_id,
          order_details.product_id,
          products.name AS product_name,
          order_details.quantity,
          order_details.price,
          order_details.tambahan

        FROM orders
        JOIN users ON orders.user_id = users.id

        LEFT JOIN order_details
          ON orders.id = order_details.order_id

        LEFT JOIN products
          ON order_details.product_id = products.id
      `;

      let values = [];

      if (req.user.role !== 'admin') {
        sql += ' WHERE orders.user_id = ?';
        values.push(req.user.id);
      }

      sql += `
        ORDER BY orders.created_at DESC, order_details.id ASC
      `;

      const results = await query(sql, values);

      // Menggabungkan baris detail menjadi satu transaksi
      const orderMap = new Map();

      for (const row of results) {
        if (!orderMap.has(row.id)) {
          orderMap.set(row.id, {
            id: row.id,
            user_id: row.user_id,
            cashier_name: row.cashier_name,
            total_price: row.total_price,
            status: row.status,
            created_at: row.created_at,
            tingkat: row.tingkat,
            metode_pembayaran: row.metode_pembayaran,
            items: [],
          });
        }

        // Masukkan detail produk jika tersedia
        if (row.detail_id !== null) {
          orderMap.get(row.id).items.push({
            detail_id: row.detail_id,
            product_id: row.product_id,
            product_name: row.product_name || 'Produk tidak tersedia',
            quantity: Number(row.quantity),
            price: Number(row.price),
            tambahan: row.tambahan,
          });
        }
      }

      const orders = Array.from(orderMap.values());

      return res.status(200).json({
        success: true,
        message: 'Data pesanan berhasil diambil',
        data: orders,
      });

    } catch (err) {
      console.error('Gagal mengambil pesanan:', err);

      return res.status(500).json({
        success: false,
        message: 'Gagal mengambil data pesanan',
      });
    }
  }
);

// Melihat detail pesanan
app.get(
  '/api/orders/:id',
  authenticateToken,
  async (req, res) => {
    try {
      const orderId = Number(req.params.id);

      if (!Number.isInteger(orderId) || orderId <= 0) {
        return res.status(400).json({
          success: false,
          message: 'ID pesanan tidak valid',
        });
      }

      let sql = `
        SELECT
          orders.id AS order_id,
          orders.user_id,
          users.name AS cashier_name,
          orders.total_price,
          orders.status,
          orders.created_at,
          orders.tingkat,
          orders.metode_pembayaran,
          order_details.tambahan,
          order_details.id AS detail_id,
          order_details.product_id,
          products.name AS product_name,
          order_details.quantity,
          order_details.price
        FROM orders
        JOIN users ON orders.user_id = users.id
        LEFT JOIN order_details
          ON orders.id = order_details.order_id
        LEFT JOIN products
          ON order_details.product_id = products.id
        WHERE orders.id = ?
      `;

      const values = [orderId];

      if (req.user.role !== 'admin') {
        sql += ' AND orders.user_id = ?';
        values.push(req.user.id);
      }

      const results = await query(sql, values);

      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Pesanan tidak ditemukan',
        });
      }

      const order = {
        order_id: results[0].order_id,
        user_id: results[0].user_id,
        cashier_name: results[0].cashier_name,
        total_price: results[0].total_price,
        status: results[0].status,
        created_at: results[0].created_at,
        tingkat: results[0].tingkat,
        metode_pembayaran: results[0].metode_pembayaran,
        items: results
          .filter(item => item.detail_id !== null)
          .map(item => ({
            tambahan: item.tambahan,
            detail_id: item.detail_id,
            product_id: item.product_id,
            product_name: item.product_name,
            quantity: item.quantity,
            price: item.price,
          })),
      };

      return res.status(200).json({
        success: true,
        message: 'Detail pesanan berhasil diambil',
        data: order,
      });
    } catch (err) {
      console.error('Gagal mengambil detail pesanan:', err);

      return res.status(500).json({
        success: false,
        message: 'Gagal mengambil detail pesanan',
      });
    }
  }
);

// Membuat pesanan baru
// user_id otomatis mengikuti akun yang sedang login
app.post(
  '/api/orders',
  authenticateToken,
  async (req, res) => {
    const {
      items,
      tingkat = null,
      metode_pembayaran = null,
    } = req.body;

    let transactionStarted = false;

    const daftarTingkat = [
      'Ceremonial Grade',
      'Premium Grade',
    ];

    const daftarPembayaran = ['Cash', 'Qris'];

    const daftarTambahan = [
      'Cold Wisk',
      'Extra Matcha 10K',
      'Extra Matcha 5K',
      'Oatside',
      'Tidak Ada',
    ];

    const hargaTambahan = {
      'Cold Wisk': 3000,
      'Extra Matcha 10K': 10000,
      'Extra Matcha 5K': 5000,
      'Oatside': 5000,
      'Tidak Ada': 0,
    };

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Daftar produk wajib diisi',
      });
    }

    if (
      tingkat !== null &&
      !daftarTingkat.includes(tingkat)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Tingkat matcha tidak valid',
      });
    }

    if (
      metode_pembayaran !== null &&
      !daftarPembayaran.includes(metode_pembayaran)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Metode pembayaran tidak valid',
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
          message: 'Product ID dan quantity tidak valid',
        });
      }

      const tambahan = item.tambahan ?? 'Tidak Ada';

      if (!daftarTambahan.includes(tambahan)) {
        return res.status(400).json({
          success: false,
          message: 'Tambahan produk tidak valid',
        });
      }
    }

    try {
      await new Promise((resolve, reject) => {
        db.beginTransaction(err => {
          if (err) reject(err);
          else {
            transactionStarted = true;
            resolve();
          }
        });
      });

      const users = await query(
        'SELECT id FROM users WHERE id = ?',
        [req.user.id]
      );

      if (users.length === 0) {
        const error = new Error('Pengguna tidak ditemukan');
        error.statusCode = 404;
        throw error;
      }

      let totalPrice = 0;
      const orderItems = [];

      for (const item of items) {
        const products = await query(
          'SELECT id, name, price, stock FROM products WHERE id = ? FOR UPDATE',
          [Number(item.product_id)]
        );

        if (products.length === 0) {
          const error = new Error(
            `Produk ID ${item.product_id} tidak ditemukan`
          );
          error.statusCode = 404;
          throw error;
        }

        const product = products[0];
        const quantity = Number(item.quantity);

        if (quantity > Number(product.stock)) {
          const error = new Error(
            `Stok ${product.id} tidak mencukupi`
          );
          error.statusCode = 400;
          throw error;
        }

        const tambahan = item.tambahan ?? 'Tidak Ada';
        const hargaProduk = Number(product.price);
        const biayaTambahan = hargaTambahan[tambahan];
        const price = hargaProduk + biayaTambahan;

        totalPrice += price * quantity;

        orderItems.push({
          product_id: product.id,
          nama_produk: product.name,
          quantity,
          price,
          tambahan,
        });
      }

      const orderResult = await query(
        `INSERT INTO orders
          (user_id, total_price, status, tingkat, metode_pembayaran)
         VALUES (?, ?, 'pending', ?, ?)`,
        [
          req.user.id,
          totalPrice,
          tingkat,
          metode_pembayaran,
        ]
      );

      const orderId = orderResult.insertId;

      for (const item of orderItems) {
        await query(
          `INSERT INTO order_details
            (order_id, product_id, quantity, price, tambahan)
           VALUES (?, ?, ?, ?, ?)`,
          [
            orderId,
            item.product_id,
            item.quantity,
            item.price,
            item.tambahan,
          ]
        );

        await query(
          'UPDATE products SET stock = stock - ? WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }

      await new Promise((resolve, reject) => {
        db.commit(err => {
          if (err) reject(err);
          else resolve();
        });
      });

      transactionStarted = false;

      let prediksiML = null;
      let pesanPrediksi = null;

      try {
        const responseML = await fetch(
         `${process.env.ML_API_URL}/predict`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              items: orderItems.map(item => ({
                nama_produk: item.nama_produk,
                tingkat,
                jumlah: item.quantity,
                tambahan: item.tambahan,
              })),
              waktu_pesanan: new Date().toISOString(),
              metode_pembayaran,
            }),
         }
       );

       if (!responseML.ok) {
         throw new Error(`ML API error: ${responseML.status}`);
       }

       const hasilML = await responseML.json();
       prediksiML = hasilML.prediksi_total_transaksi;
      } catch (error) {
        console.error('Prediksi ML gagal:', error.message);
        pesanPrediksi = 'Prediksi belum tersedia';
      }

      return res.status(201).json({
        success: true,
        message: 'Pesanan berhasil dibuat',
        data: {
          order_id: orderId,
          user_id: req.user.id,
          total_price: totalPrice,
          status: 'pending',
          tingkat,
          metode_pembayaran,
          prediksi_total_transaksi: prediksiML,
          pesan_prediksi: pesanPrediksi,
          items: orderItems,
        },
      });
    } catch (err) {
      if (transactionStarted) {
        await new Promise(resolve => {
          db.rollback(() => resolve());
        });
      }

      console.error('Gagal membuat pesanan:', err);

      return res.status(err.statusCode || 500).json({
        success: false,
        message: err.statusCode
          ? err.message
          : 'Gagal membuat pesanan',
      });
    }
  }
);

// Mengedit pesanan: khusus Admin
app.put(
  '/api/orders/:id',
  authenticateToken,
  async (req, res) => {
    const orderId = Number(req.params.id);
    const {
     items,
     tingkat,
     metode_pembayaran,
    } = req.body;
    let transactionStarted = false;

    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID pesanan tidak valid',
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Daftar produk wajib diisi',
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
          message: 'Data produk tidak valid',
        });
      }
    }

      if (
       !['Ceremonial Grade', 'Premium Grade'].includes(tingkat)
      ) {
       return res.status(400).json({
          success: false,
          message: 'Tingkat matcha tidak valid',
        });
      }

      if (!['Cash', 'Qris'].includes(metode_pembayaran)) {
        return res.status(400).json({
         success: false,
         message: 'Metode pembayaran tidak valid',
       });
      }

    try {
      await new Promise((resolve, reject) => {
        db.beginTransaction(err => {
          if (err) reject(err);
          else {
            transactionStarted = true;
            resolve();
          }
        });
      });

      // Ambil pesanan dan kunci selama transaksi
      const orders = await query(
        'SELECT id, user_id, status FROM orders WHERE id = ? FOR UPDATE',
        [orderId]
      );

      if (orders.length === 0) {
        const error = new Error('Pesanan tidak ditemukan');
        error.statusCode = 404;
        throw error;
      }

      const order = orders[0];

      // Pesanan completed tidak boleh diedit
      if (order.status === 'completed') {
        const error = new Error(
          'Pesanan yang sudah selesai tidak dapat diedit'
        );
        error.statusCode = 403;
        throw error;
      }

      // Cashier hanya boleh mengedit pesanan miliknya
      if (
        req.user.role === 'cashier' &&
        Number(order.user_id) !== Number(req.user.id)
      ) {
        const error = new Error(
          'Kamu hanya dapat mengedit pesanan milikmu sendiri'
        );
        error.statusCode = 403;
        throw error;
      }

      // Hanya admin dan cashier yang boleh mengedit
      if (!['admin', 'cashier'].includes(req.user.role)) {
        const error = new Error('Akses ditolak');
        error.statusCode = 403;
        throw error;
      }

      // Ambil detail pesanan lama
      const oldDetails = await query(
        'SELECT product_id, quantity FROM order_details WHERE order_id = ?',
        [orderId]
      );

      const daftarTambahan = [
        'Cold Wisk',
        'Extra Matcha 10K',
        'Extra Matcha 5K',
        'Oatside',
       'Tidak Ada',
      ];

      const hargaTambahan = {
        'Cold Wisk': 3000,
        'Extra Matcha 10K': 10000,
        'Extra Matcha 5K': 5000,
        'Oatside': 5000,
        'Tidak Ada': 0,
      };

      let totalPrice = 0;
      const orderItems = [];

      // Kembalikan stok pesanan lama
      for (const item of oldDetails) {
        await query(
          'UPDATE products SET stock = stock + ? WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }

      // Proses setiap baris produk secara terpisah
      for (const item of items) {
        const productId = Number(item.product_id);
        const quantity = Number(item.quantity);
        const tambahan = item.tambahan ?? 'Tidak Ada';

        if (!daftarTambahan.includes(tambahan)) {
          const error = new Error('Jenis tambahan tidak valid');
          error.statusCode = 400;
          throw error;
        }

        const products = await query(
          'SELECT id, name, price, stock FROM products WHERE id = ? FOR UPDATE',
          [productId]
        );

        if (products.length === 0) {
          const error = new Error('Produk tidak ditemukan');
          error.statusCode = 404;
          throw error;
        }

        const product = products[0];

        if (Number(product.stock) < quantity) {
          const error = new Error(
            `Stok ${product.name} tidak mencukupi`
         );
          error.statusCode = 400;
          throw error;
        }

        const price = Number(product.price) + hargaTambahan[tambahan];

        totalPrice += price * quantity;

        orderItems.push({
          product_id: product.id,
          quantity,
          price,
          tambahan,
        });

        await query(
          'UPDATE products SET stock = stock - ? WHERE id = ?',
          [quantity, productId]
        );
      }

      // Perbarui total pesanan
      await query(
        `UPDATE orders
         SET total_price = ?, tingkat = ?, metode_pembayaran = ?
         WHERE id = ?`,
        [totalPrice, tingkat, metode_pembayaran, orderId]
      );

      // Hapus detail lama
      await query(
        'DELETE FROM order_details WHERE order_id = ?',
        [orderId]
      );

      // Masukkan detail baru
      for (const item of orderItems) {
        await query(
          `INSERT INTO order_details
            (order_id, product_id, quantity, price, tambahan)
           VALUES (?, ?, ?, ?, ?)`,
          [
            orderId,
            item.product_id,
            item.quantity,
            item.price,
            item.tambahan,
          ]
        );
      }

      await new Promise((resolve, reject) => {
        db.commit(err => {
          if (err) reject(err);
          else resolve();
        });
      });

      transactionStarted = false;

      return res.status(200).json({
        success: true,
        message: 'Pesanan berhasil diperbarui',
        data: {
          order_id: orderId,
          total_price: totalPrice,
          tingkat,
          metode_pembayaran,
          items: orderItems,
        },
      });
    } catch (err) {
      if (transactionStarted) {
        await new Promise(resolve => {
          db.rollback(() => resolve());
        });
      }

      console.error('Gagal memperbarui pesanan:', err);

      return res.status(err.statusCode || 500).json({
        success: false,
        message: err.statusCode
          ? err.message
          : 'Gagal memperbarui pesanan',
      });
    }
  }
);

// Mengubah status pesanan: Admin dapat mengubah semua pesanan,
// sedangkan Kasir hanya dapat mengubah pesanan miliknya sendiri.
app.patch(
  '/api/orders/:id/status',
  authenticateToken,
  async (req, res) => {
    const orderId = Number(req.params.id);
    const { status } = req.body;
    const allowedStatus = ['completed', 'cancelled'];

    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID pesanan tidak valid',
      });
    }

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status hanya dapat diubah menjadi selesai atau dibatalkan',
      });
    }

    let transactionStarted = false;

    try {
      await new Promise((resolve, reject) => {
        db.beginTransaction(err => {
          if (err) reject(err);
          else {
            transactionStarted = true;
            resolve();
          }
        });
      });

      const orders = await query(
        'SELECT id, user_id, status FROM orders WHERE id = ? FOR UPDATE',
        [orderId]
      );

      if (orders.length === 0) {
        const error = new Error('Pesanan tidak ditemukan');
        error.statusCode = 404;
        throw error;
      }

      const order = orders[0];

      if (
        req.user.role !== 'admin' &&
        Number(order.user_id) !== Number(req.user.id)
      ) {
        const error = new Error('Kamu hanya dapat mengubah transaksi milikmu sendiri');
        error.statusCode = 403;
        throw error;
      }

      if (['completed', 'cancelled'].includes(order.status)) {
        const error = new Error(
          'Transaksi yang sudah selesai atau dibatalkan tidak dapat diubah lagi'
        );
        error.statusCode = 409;
        throw error;
      }

      // Jika dibatalkan, kembalikan stok setiap produk satu kali.
      if (status === 'cancelled') {
        const orderItems = await query(
          'SELECT product_id, quantity FROM order_details WHERE order_id = ?',
          [orderId]
        );

        for (const item of orderItems) {
          await query(
            'UPDATE products SET stock = stock + ? WHERE id = ?',
            [Number(item.quantity), item.product_id]
          );
        }
      }

      await query(
        'UPDATE orders SET status = ? WHERE id = ?',
        [status, orderId]
      );

      await new Promise((resolve, reject) => {
        db.commit(err => {
          if (err) reject(err);
          else resolve();
        });
      });

      transactionStarted = false;

      return res.status(200).json({
        success: true,
        message: status === 'completed'
          ? 'Transaksi berhasil diselesaikan'
          : 'Transaksi berhasil dibatalkan dan stok telah dikembalikan',
        data: { order_id: orderId, status },
      });
    } catch (err) {
      if (transactionStarted) {
        await new Promise(resolve => {
          db.rollback(() => resolve());
        });
      }

      console.error('Gagal mengubah status:', err);

      return res.status(err.statusCode || 500).json({
        success: false,
        message: err.statusCode
          ? err.message
          : 'Gagal mengubah status pesanan',
      });
    }
  }
);

// Menghapus pesanan: khusus Admin
app.delete(
  '/api/orders/:id',
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    const orderId = Number(req.params.id);

    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID pesanan tidak valid',
      });
    }

    try {
      await new Promise((resolve, reject) => {
        db.beginTransaction(err => {
          if (err) reject(err);
          else resolve();
        });
      });

      try {
        // Ambil dan kunci pesanan selama transaksi
        const orders = await query(
          'SELECT id, status FROM orders WHERE id = ? FOR UPDATE',
          [orderId]
        );

        if (orders.length === 0) {
          await new Promise(resolve => db.rollback(() => resolve()));

          return res.status(404).json({
            success: false,
            message: 'Pesanan tidak ditemukan',
          });
        }

        // Pesanan selesai tidak boleh dihapus
        if (orders[0].status === 'completed') {
          await new Promise(resolve => db.rollback(() => resolve()));

          return res.status(403).json({
            success: false,
            message: 'Pesanan yang sudah selesai tidak dapat dihapus',
          });
        }

        // Ambil detail pesanan untuk mengembalikan stok
        const details = await query(
          'SELECT product_id, quantity FROM order_details WHERE order_id = ?',
          [orderId]
        );

        // Kembalikan stok setiap produk
        for (const item of details) {
          await query(
            'UPDATE products SET stock = stock + ? WHERE id = ?',
            [item.quantity, item.product_id]
          );
        }

        // Hapus detail pesanan
        await query(
          'DELETE FROM order_details WHERE order_id = ?',
          [orderId]
        );

        // Hapus pesanan
        await query(
          'DELETE FROM orders WHERE id = ?',
          [orderId]
        );

        await new Promise((resolve, reject) => {
          db.commit(err => {
            if (err) reject(err);
            else resolve();
          });
        });

        return res.status(200).json({
          success: true,
          message: 'Pesanan berhasil dihapus dan stok produk dikembalikan',
          data: {
            order_id: orderId,
          },
        });
      } catch (err) {
        await new Promise(resolve => {
          db.rollback(() => resolve());
        });

        throw err;
      }
    } catch (err) {
      console.error('Gagal menghapus pesanan:', err);

      return res.status(500).json({
        success: false,
        message: 'Gagal menghapus pesanan',
      });
    }
  }
);


 // Endpoint Tanya AI (Generative AI)
app.post(
  '/api/tanya-ai',
  authenticateToken,
  async (req, res) => {
    try {
      const { pertanyaan } = req.body;

      if (!pertanyaan || !pertanyaan.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Pertanyaan tidak boleh kosong',
        });
      }

      const response = await fetch('http://127.0.0.1:8001/tanya-ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ pertanyaan }),
        signal: AbortSignal.timeout(65000),
      });

      const hasil = await response.json();

      if (!response.ok) {
        return res.status(response.status).json({
          success: false,
          message: 'Gagal menghubungi layanan Tanya AI',
        });
      }

      return res.status(200).json({
        success: true,
        jawaban: hasil.jawaban,
        grafik: hasil.grafik || null,
      });

    } catch (err) {
      console.error('Gagal memproses Tanya AI:', err.message);

      return res.status(502).json({
        success: false,
        message: 'Layanan Tanya AI sedang tidak tersedia',
      });
    }
  }
);


// Endpoint utama
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend Matchamazu berhasil dijalankan!',
  });
});

// Endpoint tidak ditemukan
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan',
  });
});

module.exports = app;
