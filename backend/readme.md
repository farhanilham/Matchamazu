# MATCHAMAZU – BACKEND DEVELOPMENT

## 1. Deskripsi Proyek

Backend MATCHAMAZU merupakan bagian dari pengembangan aplikasi Point of Sale (POS) yang bertujuan membantu digitalisasi dan meningkatkan efisiensi operasional pengelolaan pesanan pada UMKM MATCHAMAZU.

Backend dikembangkan menggunakan Node.js dan Express.js sebagai pusat pemrosesan data yang menghubungkan frontend React, database MySQL, serta layanan Generative AI dan Machine Learning.

Sistem backend menangani autentikasi pengguna, pengelolaan produk, transaksi penjualan, pengelolaan stok, upload gambar produk, serta integrasi layanan AI untuk mendukung kebutuhan operasional bisnis.

## 2. Tujuan Pengembangan

Pengembangan backend bertujuan untuk:

1. Menyediakan REST API sebagai penghubung frontend dengan database.
2. Mendukung pengelolaan produk dan katalog penjualan.
3. Mengelola transaksi dan detail pesanan secara terintegrasi.
4. Menerapkan autentikasi serta pembatasan hak akses Admin dan Kasir.
5. Menyimpan data transaksi dan produk secara persisten menggunakan MySQL.
6. Mengintegrasikan layanan Generative AI dan Machine Learning dengan aplikasi.
7. Mendukung pengelolaan gambar produk melalui Cloudinary.

## 3. Penanggung Jawab

- Nama: Farhan
- Divisi: Backend Development
- Fokus Pekerjaan: Backend Development, REST API, Database Management, Authentication, dan Integration.

## 4. Technology Stack

| Teknologi | Fungsi |
|---|---|
| Node.js | Runtime environment backend |
| Express.js | Framework pengembangan REST API |
| JavaScript | Bahasa pemrograman backend |
| MySQL | Database relasional |
| mysql2 | Driver koneksi Node.js dengan MySQL |
| MySQL Workbench | Pengelolaan database dan query SQL |
| JSON Web Token (JWT) | Autentikasi dan verifikasi token |
| bcryptjs | Hashing password pengguna |
| Multer | Middleware penerimaan upload gambar |
| Cloudinary | Penyimpanan gambar produk berbasis cloud |
| dotenv | Pengelolaan environment variables |
| CORS | Pengaturan komunikasi lintas origin |
| FastAPI | Framework layanan Generative AI |
| Fetch API | Komunikasi backend dengan layanan AI dan ML |
| Git & GitHub | Version control dan kolaborasi |

## 5. Fitur Backend

### 5.1. Authentication & User Management

Sistem autentikasi digunakan untuk mengelola akses pengguna Admin dan Kasir.

Fitur yang telah dikembangkan:

- Login Admin dan Kasir menggunakan email dan password.
- Validasi email dan password.
- Normalisasi email menjadi huruf kecil.
- Hashing password menggunakan bcryptjs dengan salt rounds 12.
- Pembuatan token menggunakan JSON Web Token (JWT).
- Masa berlaku token selama satu hari.
- Verifikasi token melalui middleware autentikasi.
- Registrasi akun Kasir secara mandiri.
- Registrasi akun Kasir oleh Admin.
- Pengambilan profil pengguna yang sedang login.
- Pembatasan akses berdasarkan role pengguna.

Pembagian hak akses:

| Fitur | Admin | Kasir |
|---|---|---|
| Login | Ya | Ya |
| Registrasi Kasir oleh Admin | Ya | Tidak |
| Registrasi mandiri | Tidak | Publik |
| Melihat profil sendiri | Ya | Ya |
| Mengelola produk | Ya | Tidak |
| Melihat seluruh pesanan | Ya | Tidak |
| Melihat pesanan sendiri | Ya | Ya |
| Mengedit pesanan | Ya | Pesanan sendiri |
| Mengubah status pesanan | Ya | Pesanan sendiri |
| Menghapus pesanan | Ya | Tidak |

### 5.2. Product Catalog Management

Backend menyediakan layanan pengelolaan katalog produk untuk mendukung operasional penjualan MATCHAMAZU.

Fitur yang telah dikembangkan:

- Menampilkan daftar produk aktif.
- Menambahkan produk baru.
- Memperbarui informasi produk.
- Mengelola nama dan deskripsi produk.
- Mengelola harga dan stok produk.
- Mengunggah gambar produk.
- Mengarsipkan produk agar tidak tampil dalam katalog.
- Menghapus produk yang belum memiliki riwayat transaksi.

Validasi produk mencakup nama produk, harga harus lebih besar dari nol, dan stok harus berupa bilangan bulat nonnegatif.

Produk yang telah memiliki riwayat transaksi tidak dapat dihapus untuk menjaga keterkaitan data transaksi.

### 5.3. Order & Transaction Management

Sistem pengelolaan pesanan merupakan salah satu fitur utama backend MATCHAMAZU.

Fitur yang telah dikembangkan:

- Membuat transaksi baru.
- Mengambil daftar transaksi.
- Melihat detail transaksi berdasarkan ID.
- Mengedit pesanan.
- Memperbarui status pesanan.
- Menghapus pesanan dengan ketentuan tertentu.
- Menyimpan detail produk dalam transaksi.
- Menghitung total harga pesanan berdasarkan produk dan tambahan.
- Mengelola stok produk berdasarkan transaksi.

Beberapa mekanisme yang diterapkan:

**Pembuatan transaksi**
- Data pengguna diambil dari token autentikasi.
- Memvalidasi produk, jumlah pembelian, tingkat matcha, metode pembayaran, dan tambahan produk.
- Memeriksa ketersediaan stok.
- Menghitung total harga transaksi.
- Menyimpan pesanan dan detail pesanan ke database.

**Pengelolaan stok**
- Stok produk berkurang ketika transaksi berhasil dibuat.
- Stok dikembalikan ketika pesanan dibatalkan.
- Stok lama dikembalikan terlebih dahulu ketika pesanan diedit, kemudian disesuaikan dengan detail pesanan terbaru.

**Pengelolaan status**
- Status pesanan dapat diubah menjadi `completed` atau `cancelled`.
- Pesanan yang sudah selesai atau dibatalkan tidak dapat diubah kembali.
- Pesanan yang sudah selesai tidak dapat dihapus.

Proses transaksi menggunakan mekanisme database transaction, termasuk `beginTransaction()`, `commit()`, dan `rollback()` untuk menjaga konsistensi data.

### 5.4. Image Upload Management

Backend mengintegrasikan Multer dan Cloudinary untuk menangani upload gambar produk.

Proses yang telah dikembangkan:

1. Menerima file gambar dari frontend menggunakan Multer.
2. Menggunakan memory storage untuk menampung file sementara dalam memori.
3. Memvalidasi format gambar JPG, PNG, dan WEBP.
4. Membatasi ukuran gambar maksimal 5 MB.
5. Mengirim gambar ke Cloudinary.
6. Menyimpan URL gambar hasil upload ke database MySQL.
7. Menggunakan kembali URL gambar lama ketika produk diedit tanpa mengunggah gambar baru.

Folder penyimpanan Cloudinary:

`matchamazu/products`

Cloudinary digunakan agar gambar produk dapat diakses melalui URL dan tidak bergantung pada penyimpanan file lokal backend.

### 5.5. Generative AI Integration – Tanya AI

Backend mengintegrasikan layanan Tanya AI yang dikembangkan menggunakan FastAPI.

Alur integrasi:

1. Frontend mengirim pertanyaan pengguna ke backend.
2. Backend memverifikasi token autentikasi.
3. Backend memvalidasi bahwa pertanyaan tidak kosong.
4. Backend meneruskan pertanyaan ke layanan FastAPI.
5. FastAPI memproses pertanyaan menggunakan layanan model AI eksternal.
6. Backend menerima jawaban dan data grafik dari layanan AI.
7. Hasil dikirim kembali ke frontend.

Respons layanan mencakup:
- Jawaban AI.
- Data grafik apabila tersedia.

Backend juga menangani kegagalan komunikasi dengan layanan AI dan memberikan respons error kepada frontend.

### 5.6. Machine Learning Integration

Backend mengintegrasikan layanan Machine Learning untuk memperoleh prediksi total transaksi.

Integrasi dilakukan ketika transaksi baru berhasil disimpan.

Data yang dikirimkan ke layanan Machine Learning meliputi:
- Nama produk.
- Tingkat matcha.
- Jumlah produk.
- Tambahan produk.
- Waktu pesanan.
- Metode pembayaran.

Backend mengirimkan data melalui endpoint `/predict` menggunakan Fetch API.

Hasil prediksi yang diterima berupa `prediksi_total_transaksi` dan dikembalikan dalam respons pembuatan transaksi.

Apabila layanan Machine Learning tidak dapat diakses atau mengalami kegagalan, transaksi tetap berhasil diproses dan backend memberikan informasi bahwa prediksi belum tersedia.

## 6. Database Management

MATCHAMAZU menggunakan MySQL sebagai database utama aplikasi.

Koneksi database dikelola menggunakan driver `mysql2` melalui file `db.js`.

Database mendukung penyimpanan dan pengelolaan:

| Data | Keterangan |
|---|---|
| Users | Informasi akun Admin dan Kasir |
| Products | Informasi produk, harga, stok, dan URL gambar |
| Orders | Data transaksi dan status pesanan |
| Order Details | Detail produk dalam setiap transaksi |

Pengambilan dan perubahan data dilakukan melalui query SQL menggunakan backend.

### 6.1 Konfigurasi Database dan Environment

1. Jalankan MySQL Server.
2. Siapkan database `matchamazu_db`.
3. Buat file `backend/.env` berdasarkan `backend/.env.example`.
4. Isi konfigurasi menggunakan kredensial lokal masing-masing.

Contoh variabel konfigurasi:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=matchamazu_db
DB_PORT=3306

JWT_SECRET=replace_with_your_own_secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

ML_API_URL=http://127.0.0.1:8002

KILAU_JANGKAU_TOKEN=your_kilau_jangkau_token

## 7. Backend Architecture

Arsitektur komunikasi backend MATCHAMAZU:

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
       +------------+-------------+
       |            |             |
       v            v             v
    AUTH API     PRODUCT API    ORDER API
       |            |             |
       +------------+-------------+
                    |
                    v
              MYSQL DATABASE
                    |
          +---------+---------+
          |                   |
          v                   v
     CLOUDINARY          AI & ML SERVICES
     IMAGE STORAGE            |
                         +----+----+
                         |         |
                         v         v
                      FASTAPI   ML API
                         |         |
                         v         v
                    EXTERNAL AI  PREDICTION
                         |
                         v
                    AI RESPONSE
```

Backend berperan sebagai penghubung antara frontend, database, penyimpanan gambar, dan layanan AI.

## 8. REST API Documentation

Seluruh endpoint backend menggunakan prefix `/api`.

### 8.1. Authentication API

| Method | Endpoint | Fungsi | Akses |
|---|---|---|---|
| POST | `/api/auth/login` | Login Admin dan Kasir | Publik |
| POST | `/api/auth/register-cashier` | Registrasi mandiri Kasir | Publik |
| POST | `/api/auth/register` | Registrasi Kasir oleh Admin | Admin |
| GET | `/api/auth/me` | Mengambil profil pengguna | Login |

### 8.2. Product API

| Method | Endpoint | Fungsi | Akses |
|---|---|---|---|
| GET | `/api/products` | Mengambil daftar produk aktif | Publik |
| POST | `/api/products` | Menambahkan produk | Admin |
| PUT | `/api/products/:id` | Memperbarui produk | Admin |
| PATCH | `/api/products/:id/archive` | Mengarsipkan produk | Admin |
| DELETE | `/api/products/:id` | Menghapus produk | Admin |

Endpoint penambahan dan pengubahan produk mendukung upload gambar.

### 8.3. Order API

| Method | Endpoint | Fungsi | Akses |
|---|---|---|---|
| GET | `/api/orders` | Mengambil daftar pesanan | Login |
| POST | `/api/orders` | Membuat transaksi baru | Login |
| GET | `/api/orders/:id` | Mengambil detail pesanan | Login |
| PUT | `/api/orders/:id` | Memperbarui pesanan | Admin / pemilik pesanan |
| PATCH | `/api/orders/:id/status` | Memperbarui status pesanan | Admin / pemilik pesanan |
| DELETE | `/api/orders/:id` | Menghapus pesanan | Admin |

### 8.4. Generative AI API

| Method | Endpoint | Fungsi | Akses |
|---|---|---|---|
| POST | `/api/tanya-ai` | Mengirim pertanyaan ke layanan Tanya AI | Login |

### 8.5. Health Check API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/` | Memeriksa apakah backend berhasil dijalankan |

## 9. Environment Configuration & Security

Backend menggunakan environment variables untuk mengelola konfigurasi aplikasi dan informasi sensitif.

Variabel lingkungan yang digunakan:

| Variabel | Fungsi |
|---|---|
| `PORT` | Port server backend |
| `DB_HOST` | Host database MySQL |
| `DB_USER` | Username database |
| `DB_PASSWORD` | Password database |
| `DB_NAME` | Nama database |
| `DB_PORT` | Port database |
| `JWT_SECRET` | Secret key JWT |
| `CLOUDINARY_CLOUD_NAME` | Identitas Cloudinary |
| `CLOUDINARY_API_KEY` | API key Cloudinary |
| `CLOUDINARY_API_SECRET` | API secret Cloudinary |
| `ML_API_URL` | Alamat layanan Machine Learning |

Aspek keamanan yang diterapkan:

- Password disimpan dalam bentuk hash menggunakan bcryptjs.
- Autentikasi menggunakan JWT.
- Endpoint tertentu dilindungi middleware autentikasi.
- Pembatasan akses dilakukan berdasarkan role pengguna.
- Query database menggunakan parameter untuk mengurangi risiko SQL injection.
- Validasi input diterapkan pada data transaksi dan produk.
- File gambar dibatasi berdasarkan tipe MIME dan ukuran.
- Informasi sensitif dikelola melalui environment variables.

## 10. Installation & Setup

### 10.1. Prerequisites

Pastikan perangkat telah memiliki:
- Node.js.
- npm.
- MySQL Server.
- MySQL Workbench.
- Git.

### 10.2. Clone Repository

```bash
git clone https://github.com/farhanilham/Matchamazu.git
```

Masuk ke direktori backend:

```bash
cd Matchamazu/backend
```

### 10.3. Install Dependencies

```bash
npm install
```

### 10.4. Environment Configuration

Buat file `.env` di dalam folder `backend`.

Contoh konfigurasi:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=matchamazu_db
DB_PORT=3306

JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

ML_API_URL=your_ml_api_url
```

Ganti seluruh nilai contoh dengan konfigurasi yang sesuai.

Pastikan database MySQL dan tabel yang dibutuhkan telah tersedia.

Layanan FastAPI Tanya AI juga perlu dijalankan dan dapat diakses oleh backend sesuai alamat layanan yang dikonfigurasi dalam implementasi aplikasi.

### 10.5. Run Development Server

```bash
npm run dev
```

### 10.6. Run Production Server

```bash
npm start
```

Backend secara default menggunakan port 3000 apabila tidak ada konfigurasi port lain.

## 11. Struktur Folder

```text
backend/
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

### Deskripsi File

| File / Folder | Fungsi |
|---|---|
| `app.js` | Konfigurasi Express, middleware, dan endpoint API |
| `server.js` | Entry point untuk menjalankan server |
| `db.js` | Pengaturan koneksi database MySQL |
| `auth.js` | Endpoint autentikasi dan pengelolaan pengguna |
| `create-admin.js` | Script pembuatan akun administrator |
| `test-api.http` | File pengujian endpoint API |
| `uploads/` | Folder pendukung upload lokal jika digunakan; penyimpanan gambar produk menggunakan Cloudinary |
| `package.json` | Informasi proyek dan dependensi |
| `package-lock.json` | Penguncian versi dependensi |
| `.gitignore` | Pengaturan file yang tidak disertakan dalam version control |

## 12. Informasi Proyek

- Nama Proyek: MATCHAMAZU
- Program: Capstone Project – Asah 2026
- Divisi: Backend Development
- Penanggung Jawab: Farhan
- Teknologi Utama: Node.js, Express.js, dan MySQL
- Integrasi: Cloudinary, Generative AI, dan Machine Learning
- Repository: https://github.com/farhanilham/Matchamazu
