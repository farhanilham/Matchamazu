# Backend System – Matchamazu

## 1. Overview

Backend Matchamazu merupakan bagian dari pengembangan sistem aplikasi Point of Sale (POS) untuk mendukung digitalisasi dan meningkatkan efisiensi operasional pengelolaan pesanan pada UMKM Matchamazu.

Backend dikembangkan menggunakan Node.js dan Express.js sebagai pusat pemrosesan data dan komunikasi antara frontend, database, serta layanan Generative AI.

Sistem ini dirancang untuk mendukung pengelolaan pesanan, autentikasi pengguna, pengelolaan katalog produk, detail transaksi, serta integrasi layanan Tanya AI.

## 2. Technology Stack

| Teknologi | Fungsi |
|---|---|
| Node.js | Runtime environment untuk menjalankan backend |
| Express.js | Framework untuk membangun server dan REST API |
| JavaScript | Bahasa pemrograman backend |
| MySQL | Relational Database Management System (RDBMS) |
| MySQL Workbench | Pengelolaan database dan eksekusi query SQL |
| dotenv | Pengelolaan konfigurasi environment |
| Postman / HTTP Client | Pengujian endpoint API |
| Git & GitHub | Version control dan kolaborasi pengembangan |

## 3. Core Backend Features

### 3.1 Order Management System

Pengembangan layanan pengelolaan pesanan sebagai fungsi utama aplikasi POS.

Fitur yang dikembangkan:
- Menambahkan data pesanan.
- Mengambil dan menampilkan data pesanan.
- Mengelola detail transaksi.
- Memperbarui informasi pesanan.
- Menghapus data pesanan.
- Mengelola perubahan status pesanan.

### 3.2 Product Catalog Management

Pengembangan layanan pengelolaan katalog produk untuk mendukung kebutuhan operasional Matchamazu.

Fitur yang dikembangkan:
- Pengelolaan data katalog produk.
- Pengelolaan informasi produk.
- Upload dan pengelolaan gambar produk.
- Penyajian detail produk.

### 3.3 Authentication & Admin Management

Pengembangan komponen autentikasi dan pengelolaan administrator.

Komponen yang tersedia:
- `auth.js` untuk kebutuhan autentikasi.
- `create-admin.js` untuk proses pembuatan akun administrator.

### 3.4 Database Management

Database MySQL digunakan untuk menyimpan dan mengelola data aplikasi Matchamazu.

Pengelolaan database dilakukan menggunakan MySQL Workbench, sedangkan koneksi database pada backend dikelola melalui komponen `db.js`.

Pengelolaan database mendukung kebutuhan:
- Penyimpanan data pesanan.
- Pengelolaan data produk.
- Penyimpanan informasi transaksi.
- Pengambilan dan pembaruan data aplikasi.
- Integrasi database dengan layanan backend.

### 3.5 Generative AI Integration – Tanya AI

Backend juga dikembangkan untuk mendukung integrasi layanan Generative AI melalui fitur Tanya AI Matchamazu.

Pengembangan integrasi mencakup:
- Komunikasi dengan layanan Generative AI melalui API.
- Pemrosesan pertanyaan pengguna.
- Pengiriman data penjualan sebagai konteks analisis.
- Pemrosesan respons AI.
- Penghubungan layanan AI dengan kebutuhan aplikasi Matchamazu.

## 4. Backend Architecture

Secara umum, arsitektur komunikasi sistem dirancang sebagai berikut:

```text
                   USER
                     |
                     v
                 FRONTEND
                     |
                     v
              BACKEND SERVER
              Node.js + Express
                     |
          +----------+----------+
          |          |          |
          v          v          v
       ORDER API  AUTH API  PRODUCT API
          |          |          |
          +----------+----------+
                     |
                     v
                MySQL Database
              (MySQL Workbench)

                     |
                     v
             GENERATIVE AI API
                     |
                     v
                 TANYA AI
```

Backend bertindak sebagai penghubung yang menerima permintaan dari frontend, memproses kebutuhan aplikasi, mengakses database, serta berkomunikasi dengan layanan eksternal.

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
└── README.md
```

### File Description

| File | Deskripsi |
|---|---|
| `app.js` | Komponen aplikasi backend dan konfigurasi layanan |
| `server.js` | Entry point untuk menjalankan server |
| `db.js` | Pengelolaan koneksi database MySQL |
| `auth.js` | Komponen autentikasi |
| `create-admin.js` | Script pembuatan administrator |
| `test-api.http` | File pengujian endpoint API |
| `package.json` | Informasi project dan dependensi |
| `package-lock.json` | Penguncian versi dependensi |
| `.gitignore` | Mengatur file yang tidak disertakan dalam version control |

## 6. API Development & Testing

Pengembangan REST API dilakukan untuk mendukung komunikasi data antara frontend dan backend.

Pengujian dilakukan menggunakan file `test-api.http` dan HTTP client untuk membantu memeriksa respons endpoint dan fungsionalitas layanan backend.

Aspek pengujian meliputi:
- Ketersediaan endpoint.
- Pengiriman dan penerimaan data.
- Pengelolaan data pesanan.
- Pengelolaan katalog produk.
- Proses autentikasi.
- Detail transaksi.
- Integrasi layanan pendukung.

## 7. Environment Configuration & Security

Konfigurasi aplikasi dikelola menggunakan environment variables agar informasi sensitif tidak ditulis langsung di dalam source code.

Informasi seperti kredensial database dan API token disimpan dalam file `.env`.

Aspek keamanan konfigurasi:
- Menggunakan environment variables untuk menyimpan kredensial.
- Tidak menuliskan API token secara langsung di source code.
- Memastikan file `.env` masuk ke dalam `.gitignore`.
- Membatasi penyebaran informasi sensitif dalam repository.

## 8. Development Responsibilities

**Farhan – Backend & Integration Developer**

Tanggung jawab pengembangan:
- Merancang dan mengembangkan backend menggunakan Node.js dan Express.js.
- Mengembangkan REST API untuk kebutuhan aplikasi POS.
- Mengembangkan layanan pengelolaan pesanan dan transaksi.
- Mengelola integrasi database MySQL.
- Mengembangkan kebutuhan autentikasi dan administrator.
- Mendukung pengembangan katalog produk dan upload gambar.
- Mengintegrasikan layanan backend dengan Generative AI.
- Melakukan pengujian dan debugging API.
- Mengintegrasikan backend dengan frontend.
- Memastikan komunikasi antar komponen sistem berjalan sesuai kebutuhan.

## 9. Development Goals

Target pengembangan backend Matchamazu:
1. Membangun layanan backend yang terstruktur dan dapat dikembangkan.
2. Mendukung pengelolaan pesanan secara terintegrasi.
3. Mempermudah pengelolaan katalog produk dan transaksi.
4. Menyediakan komunikasi data melalui REST API.
5. Mendukung autentikasi dan pengelolaan administrator.
6. Mengintegrasikan layanan Generative AI untuk mendukung kebutuhan informasi bisnis.
7. Meningkatkan efisiensi operasional pengelolaan pesanan UMKM Matchamazu.

## 10. Project Information

**Project Title:** Peningkatan Efisiensi Operasional Pengelolaan Pesanan pada UMKM Matchamazu

**Project Type:** Capstone Project

**Development Division:** Backend & Integration

**Responsible Developer:** Farhan

**Repository:** Matchamazu
