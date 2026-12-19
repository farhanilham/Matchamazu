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

Menyediakan mekanisme autentikasi untuk membedakan hak akses Admin dan Kasir.

Fitur yang dikembangkan:
- Login menggunakan email dan password.
- Pendaftaran akun Kasir secara mandiri.
- Pembuatan akun Kasir oleh Admin melalui form pengelolaan akun.
- Penyimpanan token autentikasi dan informasi pengguna menggunakan local storage.
- Verifikasi sesi pengguna melalui backend.
- Logout dan penghapusan sesi pengguna.
- Pengaturan hak akses berdasarkan role pengguna.

### 3.2 Point of Sale (POS) – Kasir

Menyediakan antarmuka transaksi untuk membantu proses pencatatan penjualan.

Fitur yang dikembangkan:
- Menampilkan daftar produk dari database.
- Menampilkan nama, harga, stok, dan gambar produk.
- Pencarian produk berdasarkan nama.
- Menambahkan produk ke keranjang.
- Mengubah jumlah produk dalam keranjang.
- Menghapus produk dari keranjang.
- Validasi jumlah pesanan berdasarkan ketersediaan stok.
- Memilih metode pembayaran Cash atau QRIS.
- Menghitung subtotal dan total pembayaran.
- Mengirim transaksi ke backend melalui REST API.
- Memperbarui stok setelah transaksi berhasil.

### 3.3 Product Catalog Management

Menyediakan antarmuka untuk pengelolaan katalog produk oleh Admin.

Fitur yang dikembangkan:
- Menampilkan daftar produk.
- Menambahkan produk baru.
- Mengubah informasi produk.
- Menghapus atau mengarsipkan produk.
- Mengelola nama dan deskripsi produk.
- Mengatur harga dan stok produk.
- Mengunggah gambar produk.
- Menampilkan gambar produk pada katalog.

### 3.4 Transaction History & Order Management

Menyediakan halaman untuk melihat dan mengelola riwayat transaksi.

Fitur yang dikembangkan:
- Menampilkan daftar transaksi.
- Melihat detail transaksi.
- Memfilter transaksi berdasarkan bulan.
- Menampilkan informasi produk dalam transaksi.
- Menampilkan nama Kasir, tanggal, status, metode pembayaran, dan total transaksi.
- Memperbarui status transaksi menjadi selesai atau dibatalkan.
- Menampilkan riwayat transaksi sesuai hak akses pengguna.
- Memuat ulang data transaksi dari backend.

### 3.5 Sales Dashboard & Analytics

Menyediakan halaman analitik untuk membantu Admin memantau kondisi penjualan Matchamazu.

Informasi yang ditampilkan:
- Total pendapatan dari transaksi yang selesai.
- Jumlah transaksi.
- Rata-rata nilai transaksi selesai.
- Jumlah produk dalam katalog.
- Peringkat lima produk terlaris berdasarkan jumlah item terjual.
- Ringkasan status transaksi.
- Daftar delapan transaksi terbaru.
- Filter periode transaksi berdasarkan bulan.

Data analitik diperoleh dari REST API backend dan diolah pada sisi frontend untuk ditampilkan dalam bentuk ringkasan dan visualisasi sederhana.

### 3.6 Generative AI – Tanya AI

Menyediakan antarmuka percakapan dengan Matcha AI untuk membantu pengguna memperoleh informasi dan analisis bisnis Matchamazu.

Fitur yang dikembangkan:
- Mengirim pertanyaan menggunakan bahasa natural.
- Menampilkan percakapan antara pengguna dan AI.
- Menyediakan contoh pertanyaan terkait bisnis dan penjualan.
- Menghubungkan frontend dengan endpoint Tanya AI melalui API client.
- Menampilkan jawaban AI dalam format Markdown.
- Menampilkan grafik batang berdasarkan data grafik yang dikirim oleh layanan AI.
- Menampilkan indikator proses ketika AI sedang menghasilkan jawaban.
- Menampilkan pesan ketika layanan AI mengalami kendala.

### 3.7 Responsive User Interface

Menyediakan antarmuka yang menyesuaikan penggunaan desktop dan perangkat mobile.

Fitur yang dikembangkan:
- Sidebar navigasi aplikasi.
- Menu navigasi untuk perangkat mobile.
- Tampilan keranjang yang dapat dibuka pada perangkat mobile.
- Penyesuaian tata letak halaman dan komponen aplikasi.
- Dialog konfirmasi untuk proses logout dan penghapusan produk.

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
├── public/
├── src/
│   ├── assets/
│   ├── services/
│   │   └── api.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js

### File Description

| File/Folder | Fungsi |
|---|---|
| `src/App.jsx` | Komponen utama aplikasi dan implementasi fitur frontend |
| `src/App.css` | Styling komponen dan halaman aplikasi |
| `src/index.css` | Styling dasar aplikasi |
| `src/main.jsx` | Entry point React untuk merender aplikasi |
| `src/services/api.js` | Konfigurasi Axios dan komunikasi dengan backend API |
| `src/assets/` | Menyimpan aset gambar dan visual aplikasi |
| `public/` | Menyimpan aset statis |
| `index.html` | HTML utama aplikasi |
| `vite.config.js` | Konfigurasi Vite |
| `package.json` | Informasi project, dependensi, dan scripts |
| `package-lock.json` | Mengunci versi dependensi |
| `.gitignore` | Mengatur file yang tidak disertakan dalam version control |
| `.oxlintrc.json` | Konfigurasi Oxlint untuk pemeriksaan kode |

## 6. Backend API Integration

Frontend Matchamazu berkomunikasi dengan dua layanan backend menggunakan Axios.

### 6.1 Main Backend API

Digunakan untuk autentikasi pengguna, pengelolaan produk, transaksi, dan pengambilan data penjualan.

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

### 6.2 Tanya AI API

Digunakan untuk menghubungkan antarmuka percakapan dengan layanan Generative AI.

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/tanya-ai` | Mengirim pertanyaan dan menerima respons Tanya AI |

### 6.3 API Communication

- Backend utama diakses melalui Axios instance `api`.
- Layanan Tanya AI diakses melalui Axios instance `aiApi`.
- Token autentikasi otomatis disertakan pada request backend utama melalui Authorization Bearer.
- Respons API digunakan untuk memperbarui tampilan dan informasi pada aplikasi.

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

Frontend Matchamazu menggunakan Axios untuk menghubungkan aplikasi dengan layanan backend melalui dua konfigurasi API client.

### 8.1 Main Backend API

API utama digunakan untuk mengelola autentikasi pengguna, katalog produk, transaksi, dan data penjualan.

Base URL:

```javascript
https://matchamazu-production.up.railway.app/api
```

### 8.2 Tanya AI API

API khusus Tanya AI digunakan untuk mengirim pertanyaan pengguna dan menerima respons dari layanan Generative AI.

Base URL:

```javascript
https://generous-abundance-production-833e681a.up.railway.app
```

### 8.3 Authentication Interceptor

API utama menggunakan Axios request interceptor untuk mengambil token autentikasi dari local storage.

Token dikirim secara otomatis melalui header:

```http
Authorization: Bearer <token>
```

Interceptor tersebut digunakan untuk mendukung komunikasi dengan endpoint backend yang memerlukan autentikasi.

### 8.4 API Client Location

Seluruh konfigurasi API client disimpan pada:

`src/services/api.js`

File tersebut menyediakan:
- `api` sebagai Axios instance untuk backend utama.
- `aiApi` sebagai Axios instance untuk layanan Tanya AI.

Konfigurasi URL dapat disesuaikan apabila alamat layanan backend berubah.

## 9. Development Responsibilities

**Zhafarina – Frontend Developer**

Bertanggung jawab dalam pengembangan antarmuka dan integrasi frontend aplikasi Matchamazu.

Ruang lingkup pekerjaan:
- Merancang dan mengembangkan antarmuka aplikasi menggunakan React.js.
- Mengembangkan halaman autentikasi Admin dan Kasir.
- Mengimplementasikan penyimpanan sesi pengguna menggunakan local storage.
- Membangun antarmuka Point of Sale (POS) dan keranjang transaksi.
- Mengembangkan katalog serta fitur pengelolaan produk.
- Mengimplementasikan upload dan penampilan gambar produk.
- Mengembangkan halaman riwayat dan detail transaksi.
- Membuat dashboard Admin dan analitik penjualan.
- Mengintegrasikan frontend dengan REST API backend menggunakan Axios.
- Mengintegrasikan antarmuka Tanya AI dengan layanan Generative AI.
- Menampilkan respons AI dalam format Markdown dan visualisasi grafik.
- Mengembangkan tampilan responsif untuk desktop dan perangkat mobile.
- Melakukan pengujian dan perbaikan fungsionalitas frontend.

## 10. Development Goals

Target pengembangan frontend Matchamazu:

1. Menyediakan antarmuka aplikasi POS yang mudah digunakan oleh Admin dan Kasir.
2. Mempermudah proses pencatatan dan pengelolaan transaksi penjualan.
3. Menyediakan fitur pengelolaan katalog produk secara terstruktur.
4. Mempermudah pemantauan riwayat dan status transaksi.
5. Menyajikan ringkasan informasi penjualan melalui dashboard dan analitik.
6. Mengintegrasikan layanan Generative AI melalui fitur Tanya AI.
7. Membangun antarmuka yang responsif dan nyaman digunakan pada berbagai perangkat.
8. Menghubungkan seluruh fitur frontend dengan layanan backend melalui REST API.

## 11. Project Information

**Project Title:** Peningkatan Efisiensi Operasional Pengelolaan Pesanan pada UMKM Matchamazu

**Project Type:** Capstone Project – Asah 2026

**Development Division:** Frontend Development

**Responsible Developer:** Zhafarina

**Repository:** https://github.com/farhanilham/Matchamazu