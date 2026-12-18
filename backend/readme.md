# Backend System – Matchamazu

## 1. Overview

Backend Matchamazu merupakan bagian dari pengembangan sistem aplikasi Point of Sale (POS) untuk mendukung digitalisasi dan meningkatkan efisiensi operasional pengelolaan pesanan pada UMKM Matchamazu.

Backend dikembangkan menggunakan Node.js dan Express.js sebagai pusat pemrosesan data dan komunikasi antara frontend, database MySQL, serta layanan Generative AI.

Sistem ini mendukung pengelolaan pesanan, autentikasi pengguna Admin dan Kasir, pengelolaan katalog produk, detail transaksi, upload gambar produk, serta integrasi layanan Tanya AI.

## 2. Technology Stack

| Teknologi | Fungsi |
|---|---|
| Node.js | Runtime environment untuk menjalankan backend |
| Express.js | Framework untuk membangun server dan REST API |
| JavaScript | Bahasa pemrograman backend |
| MySQL | Relational Database Management System (RDBMS) |
| MySQL Workbench | Aplikasi untuk mengelola database dan menjalankan query SQL |
| mysql2 | Driver koneksi Node.js dengan MySQL |
| JSON Web Token (JWT) | Autentikasi dan verifikasi token pengguna |
| bcryptjs | Hashing password pengguna |
| Multer | Pengelolaan upload gambar produk |
| dotenv | Pengelolaan konfigurasi environment |
| CORS | Pengaturan komunikasi lintas origin |
| FastAPI | Framework layanan Tanya AI |
| Git & GitHub | Version control dan kolaborasi pengembangan |

## 3. Core Backend Features

### 3.1 Order Management System

Pengembangan layanan pengelolaan pesanan sebagai fungsi utama aplikasi POS.

Fitur yang dikembangkan:
- Menambahkan data pesanan.
- Mengambil dan menampilkan daftar pesanan.
- Mengambil detail transaksi berdasarkan ID.
- Memperbarui informasi pesanan.
- Menghapus atau membatalkan pesanan sesuai mekanisme aplikasi.
- Memperbarui status pesanan.
- Mengelola detail item dalam transaksi.
- Memperbarui stok produk berdasarkan transaksi.

### 3.2 Product Catalog Management

Pengembangan layanan pengelolaan katalog produk untuk mendukung kebutuhan operasional Matchamazu.

Fitur yang dikembangkan:
- Menampilkan daftar produk.
- Menambahkan produk baru.
- Memperbarui informasi produk.
- Menghapus produk.
- Mengarsipkan produk.
- Mengelola harga dan stok produk.
- Mengunggah gambar produk menggunakan Multer.
- Menyediakan gambar produk melalui folder uploads.

### 3.3 Authentication & User Management

Pengembangan sistem autentikasi untuk membedakan hak akses Admin dan Kasir.

Fitur yang dikembangkan:
- Login Admin dan Kasir menggunakan email dan password.
- Validasi kredensial pengguna.
- Hashing password menggunakan bcryptjs.
- Pembuatan dan verifikasi token menggunakan JSON Web Token (JWT).
- Middleware autentikasi untuk melindungi endpoint.
- Pembatasan akses berdasarkan role pengguna.
- Pendaftaran akun Kasir.
- Pengelolaan akun administrator.

Komponen terkait:
- `auth.js` untuk endpoint autentikasi dan pengelolaan pengguna.
- `create-admin.js` untuk proses pembuatan akun administrator.

### 3.4 Database Management

Database MySQL digunakan sebagai tempat penyimpanan data utama aplikasi Matchamazu.

Koneksi database dikelola melalui `db.js` menggunakan driver mysql2, sedangkan MySQL Workbench digunakan untuk membantu pengelolaan database dan eksekusi query SQL.

Pengelolaan database mendukung:
- Penyimpanan data pengguna.
- Penyimpanan data produk.
- Penyimpanan data pesanan.
- Penyimpanan detail transaksi.
- Pengelolaan stok produk.
- Pengambilan dan pembaruan data melalui backend.

### 3.5 Image Upload Management

Backend menyediakan mekanisme upload gambar produk menggunakan Multer.

Fitur yang dikembangkan:
- Menerima file gambar dari frontend.
- Memvalidasi format gambar JPG, PNG, dan WEBP.
- Membatasi ukuran file gambar hingga 5 MB.
- Menyimpan file gambar pada folder `uploads/`.
- Menyediakan akses gambar melalui endpoint statis `/uploads`.

### 3.6 Generative AI Integration – Tanya AI

Backend Node.js juga menyediakan endpoint integrasi untuk fitur Tanya AI Matchamazu.

Endpoint backend `/api/tanya-ai` meneruskan pertanyaan pengguna ke layanan Generative AI yang dikembangkan menggunakan FastAPI.

Pengembangan integrasi mencakup:
- Menerima pertanyaan dari frontend.
- Mengirimkan pertanyaan dan konteks data penjualan ke layanan AI.
- Menghubungkan backend Node.js dengan layanan FastAPI.
- Memproses respons dari layanan AI.
- Mengirimkan hasil jawaban kembali ke frontend.

Layanan Tanya AI menggunakan API model bahasa eksternal untuk membantu memberikan informasi dan analisis berdasarkan konteks bisnis Matchamazu.

## 4. Backend Architecture

Arsitektur komunikasi sistem Matchamazu:

```text
                  USER
                    |
                    v
              REACT FRONTEND
                    |
                    v
             NODE.JS BACKEND
              EXPRESS.JS
                    |
        +-----------+-----------+
        |           |           |
        v           v           v
    AUTH API     ORDER API   PRODUCT API
        |           |           |
        +-----------+-----------+
                    |
                    v
               MYSQL DATABASE
                    |
                    |
          +---------+---------+
          |                   |
          v                   v
      TRANSACTION         TANYA AI API
                              |
                              v
                         FASTAPI SERVICE
                              |
                              v
                       EXTERNAL AI API
                              |
                              v
                         AI RESPONSE
                              |
                              v
                        REACT FRONTEND
```

Backend berperan sebagai penghubung antara frontend, database MySQL, dan layanan Generative AI. Setiap permintaan diproses melalui endpoint yang sesuai dengan kebutuhan aplikasi.

## 5. Project Structure

```text
backend/
│
├── .gitignore
├── app.js
├── auth.js
├── create-admin.js
├── db.js
├── server.js
├── package.json
├── package-lock.json
├── test-api.http
├── uploads/
└── README.md
```

### File Description

| File / Folder | Deskripsi |
|---|---|
| `app.js` | Konfigurasi aplikasi Express, middleware, dan endpoint API |
| `server.js` | Entry point untuk koneksi database dan menjalankan server |
| `db.js` | Pengaturan koneksi database MySQL |
| `auth.js` | Endpoint autentikasi dan pengelolaan pengguna |
| `create-admin.js` | Script pembuatan akun administrator |
| `test-api.http` | File pengujian endpoint API |
| `uploads/` | Penyimpanan gambar produk yang diunggah |
| `package.json` | Informasi project, scripts, dan dependensi |
| `package-lock.json` | Penguncian versi dependensi |
| `.gitignore` | Mengatur file yang tidak disertakan dalam version control |

## 6. API Development & Testing

REST API dikembangkan menggunakan Express.js untuk mendukung komunikasi data antara frontend dan backend.

Beberapa endpoint utama yang tersedia:

### Authentication API

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/auth/login` | Login Admin dan Kasir |
| POST | `/api/auth/register` | Pendaftaran akun Kasir oleh Admin |
| POST | `/api/auth/register-cashier` | Pendaftaran akun Kasir |

### Product API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/products` | Mengambil daftar produk |
| POST | `/api/products` | Menambahkan produk |
| PUT | `/api/products/:id` | Memperbarui informasi produk |
| PATCH | `/api/products/:id/archive` | Mengarsipkan produk |
| DELETE | `/api/products/:id` | Menghapus produk |

### Order API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/orders` | Mengambil daftar pesanan |
| POST | `/api/orders` | Membuat transaksi baru |
| GET | `/api/orders/:id` | Mengambil detail pesanan |
| PUT | `/api/orders/:id` | Memperbarui pesanan |
| PATCH | `/api/orders/:id/status` | Memperbarui status pesanan |

### Generative AI API

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/tanya-ai` | Mengirim pertanyaan ke layanan Tanya AI |

Pengujian API didukung oleh file `test-api.http` untuk membantu memeriksa request, response, dan fungsionalitas endpoint.

## 7. Environment Configuration & Security

Konfigurasi aplikasi menggunakan environment variables agar informasi sensitif tidak ditulis langsung dalam source code.

Variabel lingkungan yang dibutuhkan meliputi:
- `PORT`
- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `DB_PORT`
- `JWT_SECRET`

Aspek keamanan yang diterapkan:
- Menggunakan environment variables untuk menyimpan kredensial.
- Menggunakan bcryptjs untuk hashing password.
- Menggunakan JWT untuk autentikasi pengguna.
- Menggunakan middleware untuk membatasi akses endpoint.
- Memastikan file `.env` tidak diunggah ke repository.
- Membatasi akses fitur berdasarkan role pengguna.

## 8. Installation & Setup

### Prerequisites

Pastikan perangkat telah memiliki:
- Node.js dan npm.
- MySQL Server.
- MySQL Workbench.
- Git.

### Clone Repository

```bash
git clone https://github.com/farhanilham/Matchamazu.git
```

Masuk ke folder backend:

```bash
cd Matchamazu/backend
```

### Install Dependencies

```bash
npm install
```

### Environment Configuration

Buat file `.env` di dalam folder backend dan sesuaikan konfigurasi database:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=matchamazu
DB_PORT=3306

JWT_SECRET=your_secret_key
```

Ganti nilai konfigurasi sesuai pengaturan lokal masing-masing.

Pastikan database dan tabel yang diperlukan sudah tersedia sebelum menjalankan backend.

### Run Development Server

```bash
npm run dev
```

### Run Production Server

```bash
npm start
```

Jika koneksi database berhasil, server akan berjalan pada port yang telah dikonfigurasi.

## 9. Development Responsibilities

**Farhan – Backend & Integration Developer**

Tanggung jawab pengembangan:
- Merancang dan mengembangkan backend menggunakan Node.js dan Express.js.
- Mengembangkan REST API untuk kebutuhan aplikasi POS.
- Mengembangkan layanan pengelolaan pesanan dan transaksi.
- Mengelola integrasi database MySQL.
- Mengembangkan autentikasi Admin dan Kasir.
- Mengembangkan pengelolaan katalog produk dan upload gambar.
- Mengintegrasikan backend dengan layanan Generative AI.
- Melakukan pengujian dan debugging API.
- Mengintegrasikan backend dengan frontend.
- Memastikan komunikasi antar komponen sistem berjalan sesuai kebutuhan.

## 10. Development Goals

Target pengembangan backend Matchamazu:
1. Membangun layanan backend yang terstruktur dan dapat dikembangkan.
2. Mendukung pengelolaan pesanan secara terintegrasi.
3. Mempermudah pengelolaan katalog produk dan transaksi.
4. Menyediakan komunikasi data melalui REST API.
5. Mendukung autentikasi dan pengelolaan administrator.
6. Mengintegrasikan layanan Generative AI untuk mendukung kebutuhan informasi bisnis.
7. Meningkatkan efisiensi operasional pengelolaan pesanan UMKM Matchamazu.

## 11. Project Information

**Project Title:** Peningkatan Efisiensi Operasional Pengelolaan Pesanan pada UMKM Matchamazu

**Project Type:** Capstone Project – Asah 2026

**Development Division:** Backend & Integration

**Responsible Developer:** Farhan

**Repository:** https://github.com/farhanilham/Matchamazu
