
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET belum diatur di file .env');
}

// Helper query database
function query(sql, values = []) {
  return new Promise((resolve, reject) => {
    db.query(sql, values, (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
}

// Verifikasi token
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Token tidak ditemukan',
    });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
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

// Hanya Admin yang boleh mengakses
function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Akses hanya untuk Admin',
    });
  }

  next();
}

// ======================================
// LOGIN ADMIN DAN KASIR
// POST /api/auth/login
// ======================================

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email dan password wajib diisi',
      });
    }

    const users = await query(
      `SELECT id, name, email, password, role
       FROM users
       WHERE email = ?`,
      [email.trim().toLowerCase()]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Email atau password salah',
      });
    }

    const user = users[0];

    // Akun demo dinonaktifkan
    if (
      user.email === 'demo-disabled@example.invalid'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Akun ini sudah dinonaktifkan',
      });
    }

    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {
      return res.status(401).json({
        success: false,
        message: 'Email atau password salah',
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      JWT_SECRET,
      {
        expiresIn: '1d',
      }
    );

    return res.status(200).json({
      success: true,
      message: 'Login berhasil',
      data: {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (error) {
    console.error('Login gagal:', error);

    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat login',
    });
  }
});

// ======================================
// PENDAFTARAN MANDIRI KASIR (PUBLIK)
// POST /api/auth/register-cashier
// Role selalu dipaksa menjadi cashier dari backend.
// ======================================

router.post('/register-cashier', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password || !name.trim() || !email.trim()) {
      return res.status(400).json({ success: false, message: 'Nama, email, dan password wajib diisi' });
    }

    if (password.length < 8) {
      return res.status(400).json({ success: false, message: 'Password minimal 8 karakter' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUsers = await query('SELECT id FROM users WHERE email = ?', [normalizedEmail]);

    if (existingUsers.length > 0) {
      return res.status(409).json({ success: false, message: 'Email sudah terdaftar' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const result = await query(
      `INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'cashier')`,
      [name.trim(), normalizedEmail, hashedPassword]
    );

    return res.status(201).json({
      success: true,
      message: 'Akun Kasir berhasil dibuat. Silakan login.',
      data: { id: result.insertId, name: name.trim(), email: normalizedEmail, role: 'cashier' },
    });
  } catch (error) {
    console.error('Pendaftaran mandiri Kasir gagal:', error);
    return res.status(500).json({ success: false, message: 'Terjadi kesalahan saat mendaftar' });
  }
});

// ======================================
// REGISTRASI KASIR OLEH ADMIN
// POST /api/auth/register
// ======================================

router.post(
  '/register',
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    try {
      const { name, email, password } = req.body;

      if (
        !name ||
        !email ||
        !password ||
        !name.trim() ||
        !email.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: 'Nama, email, dan password wajib diisi',
        });
      }

      if (password.length < 8) {
        return res.status(400).json({
          success: false,
          message: 'Password minimal 8 karakter',
        });
      }

      const normalizedEmail = email.trim().toLowerCase();

      const existingUsers = await query(
        'SELECT id FROM users WHERE email = ?',
        [normalizedEmail]
      );

      if (existingUsers.length > 0) {
        return res.status(409).json({
          success: false,
          message: 'Email sudah terdaftar',
        });
      }

      const hashedPassword = await bcrypt.hash(
        password,
        12
      );

      const result = await query(
        `INSERT INTO users (name, email, password, role)
         VALUES (?, ?, ?, 'cashier')`,
        [
          name.trim(),
          normalizedEmail,
          hashedPassword,
        ]
      );

      return res.status(201).json({
        success: true,
        message: 'Akun kasir berhasil dibuat',
        data: {
          id: result.insertId,
          name: name.trim(),
          email: normalizedEmail,
          role: 'cashier',
        },
      });
    } catch (error) {
      console.error('Registrasi kasir gagal:', error);

      return res.status(500).json({
        success: false,
        message: 'Terjadi kesalahan saat membuat akun kasir',
      });
    }
  }
);

// ======================================
// PROFIL PENGGUNA YANG SEDANG LOGIN
// GET /api/auth/me
// ======================================

router.get('/me', authenticateToken, async (req, res) => {
  try {
    const users = await query(
      `SELECT id, name, email, role
       FROM users
       WHERE id = ?`,
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pengguna tidak ditemukan',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Profil berhasil diambil',
      data: users[0],
    });
  } catch (error) {
    console.error('Gagal mengambil profil:', error);

    return res.status(500).json({
      success: false,
      message: 'Gagal mengambil profil pengguna',
    });
  }
});

module.exports = router;
