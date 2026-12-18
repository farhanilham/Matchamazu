# Frontend Application – Matchamazu

## 1. Overview

Frontend Matchamazu merupakan bagian dari pengembangan aplikasi Point of Sale (POS) untuk mendukung digitalisasi dan meningkatkan efisiensi operasional pengelolaan pesanan pada UMKM Matchamazu.

Frontend dikembangkan menggunakan React.js dan Vite untuk menyediakan antarmuka pengguna yang interaktif, responsif, dan mudah digunakan oleh Admin maupun Kasir.

Aplikasi ini terintegrasi dengan backend melalui REST API untuk mendukung proses autentikasi, pengelolaan katalog produk, pencatatan transaksi, pemantauan penjualan, serta penggunaan fitur Tanya AI.

## 2. Technology Stack

| Teknologi | Fungsi |
|---|---|
| React.js | Membangun antarmuka pengguna berbasis komponen |
| Vite | Development server dan build aplikasi |
| JavaScript (ES6+) | Bahasa pemrograman frontend |
| Axios | Komunikasi HTTP dengan backend REST API |
| React Markdown | Menampilkan respons AI dalam format Markdown |
| Remark GFM | Mendukung format Markdown seperti tabel dan daftar |
| Recharts | Membuat visualisasi data dan grafik penjualan |
| CSS | Mengatur tampilan dan layout aplikasi |
| Git & GitHub | Version control dan kolaborasi pengembangan |

## 3. Main Features

### 3.1 Authentication & User Management

Menyediakan mekanisme autentikasi untuk membedakan hak akses pengguna Admin dan Kasir.

Fitur yang dikembangkan:
- Login menggunakan email dan password.
- Pendaftaran akun Kasir.
- Pengelolaan sesi login menggunakan token.
- Penyimpanan informasi pengguna pada local storage.
- Verifikasi sesi pengguna melalui backend.
- Logout dan penghapusan sesi pengguna.
- Pengelolaan akun Kasir oleh Admin.

### 3.2 Point of Sale (POS) – Kasir

Menyediakan antarmuka transaksi untuk membantu proses pencatatan penjualan.

Fitur yang dikembangkan:
- Menampilkan daftar produk dari database.
- Menampilkan harga, stok, dan gambar produk.
- Pencarian produk.
- Filter produk berdasarkan kategori.
- Menambahkan produk ke keranjang.
- Mengubah jumlah produk dalam keranjang.
- Validasi jumlah pesanan berdasarkan ketersediaan stok.
- Memilih metode pembayaran.
- Menghitung total transaksi.
- Menyimpan transaksi melalui backend.

### 3.3 Product Catalog Management

Menyediakan antarmuka untuk pengelolaan katalog produk.

Fitur yang dikembangkan:
- Menampilkan data produk.
- Menambahkan produk baru.
- Mengubah informasi produk.
- Menghapus atau mengarsipkan produk.
- Mengelola nama dan deskripsi produk.
- Mengatur harga dan stok produk.
- Mengunggah gambar produk.
- Menampilkan gambar produk pada aplikasi.

### 3.4 Transaction History & Order Management

Menyediakan halaman untuk melihat dan mengelola riwayat transaksi.

Fitur yang dikembangkan:
- Menampilkan daftar transaksi.
- Melihat detail transaksi.
- Memfilter transaksi berdasarkan bulan.
- Menampilkan informasi produk dalam transaksi.
- Memperbarui status transaksi.
- Mendukung pembatalan transaksi melalui backend.
- Menampilkan riwayat transaksi sesuai hak akses pengguna.

### 3.5 Sales Dashboard & Analytics

Menyediakan dashboard untuk membantu Admin memantau kondisi penjualan.

Informasi yang ditampilkan:
- Total pendapatan dari transaksi selesai.
- Jumlah transaksi.
- Rata-rata nilai transaksi.
- Jumlah produk dalam katalog.
- Peringkat produk terlaris.
- Ringkasan status transaksi.
- Daftar transaksi terbaru.
- Filter periode transaksi berdasarkan bulan.

Visualisasi data dikembangkan menggunakan Recharts untuk membantu penyajian informasi penjualan secara lebih mudah dipahami.

### 3.6 Generative AI – Tanya AI

Menyediakan antarmuka percakapan dengan Matcha AI untuk membantu pengguna memperoleh informasi dan analisis bisnis Matchamazu.

Fitur yang dikembangkan:
- Mengirim pertanyaan menggunakan bahasa natural.
- Menampilkan percakapan antara pengguna dan AI.
- Menghubungkan frontend dengan endpoint Tanya AI pada backend.
- Menampilkan jawaban AI dalam format Markdown.
- Menampilkan grafik dari respons AI jika tersedia.
- Menampilkan indikator proses ketika AI sedang menghasilkan jawaban.
- Menampilkan pesan ketika layanan AI mengalami kendala.

## 4. Frontend Architecture & Integration

Frontend berperan sebagai lapisan antarmuka yang menghubungkan pengguna dengan layanan backend.

Arsitektur komunikasi aplikasi:

```text
                 USER
                   |
                   v
             REACT FRONTEND
                   |
       +-----------+-----------+
       |           |           |
       v           v           v
   LOGIN &       POS &       DASHBOARD
   REGISTER     PRODUCTS     ANALYTICS
       |           |           |
       +-----------+-----------+
                   |
                   v
              AXIOS CLIENT
                   |
                   v
             REST API BACKEND
             Node.js + Express
                   |
          +--------+--------+
          |        |        |
          v        v        v
       MYSQL    ORDER API  PRODUCT API
                   |
                   v
              TANYA AI API
                   |
                   v
              AI RESPONSE
                   |
                   v
             REACT FRONTEND
```

Komunikasi frontend dan backend menggunakan Axios dengan konfigurasi API client pada `src/services/api.js`.

Token autentikasi yang tersimpan pada local storage secara otomatis disertakan pada setiap HTTP request melalui Axios request interceptor menggunakan header Authorization Bearer.

## 5. Project Structure

```text
frontend/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### File Description

| File | Fungsi |
|---|---|
| `App.jsx` | Komponen utama aplikasi dan implementasi fitur frontend |
| `App.css` | Styling komponen dan halaman aplikasi |
| `index.css` | Styling dasar aplikasi |
| `main.jsx` | Entry point React untuk merender aplikasi |
| `services/api.js` | Konfigurasi Axios dan autentikasi request API |
| `assets/` | Menyimpan aset gambar dan visual aplikasi |
| `public/` | Menyimpan aset statis |
| `index.html` | HTML utama aplikasi |
| `vite.config.js` | Konfigurasi Vite |
| `package.json` | Informasi project, dependensi, dan scripts |
| `.gitignore` | Mengatur file yang tidak disertakan dalam version control |

## 6. Backend API Integration

Frontend berkomunikasi dengan backend menggunakan REST API.

Beberapa endpoint yang digunakan dalam implementasi frontend:

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/auth/me` | Memverifikasi sesi pengguna |
| POST | `/api/auth/login` | Login Admin atau Kasir |
| POST | `/api/auth/register-cashier` | Pendaftaran akun Kasir |
| POST | `/api/auth/register` | Pembuatan akun Kasir oleh Admin |
| GET | `/api/products` | Mengambil daftar produk |
| POST | `/api/products` | Menambahkan produk |
| PUT | `/api/products/:id` | Mengubah informasi produk |
| DELETE | `/api/products/:id` | Menghapus produk |
| PATCH | `/api/products/:id/archive` | Mengarsipkan produk |
| GET | `/api/orders` | Mengambil daftar transaksi |
| POST | `/api/orders` | Menyimpan transaksi |
| GET | `/api/orders/:id` | Mengambil detail transaksi |
| PATCH | `/api/orders/:id/status` | Memperbarui status transaksi |
| POST | `/api/tanya-ai` | Mengirim pertanyaan ke layanan Tanya AI |

## 7. Installation & Setup

### Prerequisites

Pastikan perangkat telah memiliki:
- Node.js dan npm.
- Git.
- Backend Matchamazu yang sudah dikonfigurasi dan dapat dijalankan.

### Clone Repository

```bash
git clone https://github.com/farhanilham/Matchamazu.git
```

Masuk ke direktori frontend:

```bash
cd Matchamazu/frontend
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Setelah server berjalan, buka alamat lokal yang ditampilkan oleh Vite pada terminal.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Run Linter

```bash
npm run lint
```

## 8. API Configuration

Konfigurasi komunikasi API terdapat pada:

`src/services/api.js`

Konfigurasi saat ini menggunakan alamat backend lokal:

```javascript
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
});
```

Sebelum aplikasi dijalankan pada lingkungan production, alamat tersebut perlu disesuaikan dengan URL backend yang digunakan.

Pastikan backend berjalan dan dapat diakses agar fitur login, katalog produk, transaksi, dashboard, dan Tanya AI dapat berkomunikasi dengan server.

## 9. Development Responsibilities

**Zhafarina – Full Stack Developer (Frontend)**

Tanggung jawab pengembangan:
- Merancang dan mengembangkan antarmuka aplikasi menggunakan React.js.
- Mengembangkan halaman login dan pendaftaran pengguna.
- Membangun antarmuka POS dan keranjang transaksi.
- Mengembangkan fitur katalog dan pengelolaan produk.
- Mengembangkan halaman riwayat dan detail transaksi.
- Membuat dashboard serta visualisasi data penjualan.
- Mengintegrasikan frontend dengan REST API backend.
- Mengintegrasikan antarmuka Tanya AI dengan layanan backend.
- Mengembangkan tampilan yang mendukung penggunaan desktop dan perangkat mobile.
- Melakukan pengujian tampilan dan fungsionalitas frontend.

## 10. Development Goals

Target pengembangan frontend Matchamazu:
1. Menyediakan antarmuka POS yang mudah digunakan oleh Admin dan Kasir.
2. Mempermudah proses pencatatan transaksi penjualan.
3. Mempermudah pengelolaan katalog produk.
4. Menyediakan akses riwayat dan detail transaksi.
5. Menampilkan informasi penjualan melalui dashboard.
6. Menyediakan antarmuka Tanya AI untuk mendukung kebutuhan informasi bisnis.
7. Mengintegrasikan seluruh fitur frontend dengan backend secara terstruktur.

## 11. Project Information

**Project Title:** Peningkatan Efisiensi Operasional Pengelolaan Pesanan pada UMKM Matchamazu

**Project Type:** Capstone Project – Asah 2026

**Development Division:** Full Stack Development – Frontend

**Responsible Developer:** Zhafarina

**Repository:** https://github.com/farhanilham/Matchamazu

