
const bcrypt = require('bcryptjs');
const readline = require('readline');
const db = require('./db');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise(resolve => {
    rl.question(question, resolve);
  });
}

async function createAdmin() {
  try {
    const name = 'Farhan';
    const email = 'farhanaja@gmail.com';

    console.log('\n=== BUAT ADMIN MATCHAMAZU ===');
    console.log('Nama  :', name);
    console.log('Email :', email);

    const password = await ask('Masukkan password Admin: ');

    if (password.length < 8) {
      throw new Error('Password minimal 8 karakter.');
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const existing = await new Promise((resolve, reject) => {
      db.query(
        'SELECT id FROM users WHERE email = ?',
        [email],
        (err, results) => {
          if (err) reject(err);
          else resolve(results);
        }
      );
    });

    if (existing.length > 0) {
      throw new Error('Email sudah terdaftar. Admin tidak dibuat ulang.');
    }

    const result = await new Promise((resolve, reject) => {
      db.query(
        `INSERT INTO users (name, email, password, role)
         VALUES (?, ?, ?, 'admin')`,
        [name, email, hashedPassword],
        (err, results) => {
          if (err) reject(err);
          else resolve(results);
        }
      );
    });

    console.log('\nAdmin berhasil dibuat!');
    console.log('ID    :', result.insertId);
    console.log('Nama  :', name);
    console.log('Email :', email);
    console.log('Role  : admin');
  } catch (error) {
    console.error('\nGagal membuat Admin:', error.message);
  } finally {
    rl.close();
    db.end();
  }
}

db.connect(err => {
  if (err) {
    console.error('Koneksi database gagal:', err.message);
    rl.close();
    return;
  }

  createAdmin();
});
