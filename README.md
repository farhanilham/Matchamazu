# MATCHAMAZU
### Website Pengelolaan Pesanan UMKM Matchamazu

**Digital Solution for UMKM Management**

## 1. Deskripsi Proyek

MATCHAMAZU merupakan aplikasi berbasis web yang dikembangkan untuk membantu pengelolaan operasional UMKM Matchamazu. Aplikasi ini berfokus pada pengelolaan transaksi penjualan, produk, pesanan pelanggan, dan analisis penjualan.

MATCHAMAZU mengintegrasikan teknologi Full-Stack Development, Data Science, Machine Learning, dan Generative AI untuk mendukung proses operasional serta pengambilan keputusan bisnis berdasarkan data.

## 2. Fitur Utama

- **Kasir (Point of Sale):** Mengelola pesanan dan transaksi pelanggan.
- **Riwayat Transaksi:** Melihat catatan transaksi yang telah dilakukan.
- **Manajemen Produk:** Mengelola informasi dan data produk.
- **Analitik Penjualan:** Menampilkan ringkasan dan informasi penjualan.
- **Tanya AI:** Memungkinkan pengguna bertanya mengenai kondisi bisnis dan memperoleh insight berdasarkan data penjualan.
- **Prediksi Transaksi:** Memperkirakan nilai transaksi menggunakan model Machine Learning.
- **Pengaturan:** Mengelola pengaturan aplikasi sesuai hak akses pengguna.

## 3. Teknologi yang Digunakan

| Komponen | Teknologi |
|---|---|
| Frontend | React.js, Vite, Axios |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Generative AI | Python, FastAPI, DeepSeek melalui Kilau Jangkau API |
| Machine Learning | Python, Scikit-learn, Pandas, Joblib |
| Data Science | Python, Pandas, analisis data |
| Version Control | Git dan GitHub |

## 4. Struktur Repository

```text
Matchamazu/
├── backend/          # REST API, autentikasi, dan database
├── data-science/     # Analisis dan pengolahan data
├── docs/             # Dokumentasi proyek
├── frontend/         # Antarmuka aplikasi React
├── generative-ai/    # Layanan Tanya AI
├── machine-learning/ # Model dan API prediksi transaksi
└── README.md
```

## 5. Persyaratan Sistem

Sebelum menjalankan aplikasi, siapkan:

- Node.js dan npm
- Python
- MySQL Server
- Git
- Browser modern

## 6. Instalasi dan Konfigurasi

Clone repository:

```bash
git clone https://github.com/farhanilham/Matchamazu.git
cd Matchamazu
```

### 6.1 Konfigurasi Database dan Environment

1. Jalankan MySQL Server.
2. Siapkan database `matchamazu_db` beserta tabel yang dibutuhkan oleh backend.
3. Buat file `backend/.env` berdasarkan template `backend/.env.example`.
4. Isi konfigurasi menggunakan kredensial lokal masing-masing.

Contoh variabel konfigurasi:

```env
PORT=3000

# MySQL Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=matchamazu_db
DB_PORT=3306

# Authentication
JWT_SECRET=replace_with_your_own_secret

# Machine Learning API
ML_API_URL=http://127.0.0.1:8002

# Generative AI
KILAU_JANGKAU_TOKEN=your_kilau_jangkau_token
```

**Penting:** Nilai di atas hanya contoh. Jangan mengunggah file `.env`, password, atau token API ke GitHub.

> Catatan: Struktur database harus disiapkan sebelum layanan backend dan Generative AI dijalankan. Gunakan skema database resmi dari tim pengembang.

### 6.2 Pengaturan Hak Akses Pengguna

MATCHAMAZU menggunakan dua jenis akun:

- **Admin:** Satu akun utama yang digunakan oleh pemilik UMKM untuk mengelola operasional dan mengatur akun Kasir.
- **Kasir:** Beberapa akun yang dapat digunakan oleh karyawan untuk melakukan transaksi sesuai hak aksesnya.

## 7. Menjalankan Aplikasi

Setiap layanan dijalankan pada terminal terpisah dari direktori utama repository.

### 7.1 Backend

```bash
cd backend
npm install
npm run dev
```

Backend berjalan secara default pada:

`http://localhost:3000`

### 7.2 Frontend

Buka terminal baru:

```bash
cd frontend
npm install
npm run dev
```

Vite akan menampilkan alamat lokal frontend di terminal, biasanya:

`http://localhost:5173`

### 7.3 Generative AI

Buka terminal baru dari direktori utama repository:

```bash
cd generative-ai
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements.txt
python3 -m uvicorn api:app --reload --host 127.0.0.1 --port 8001
```

Pada Windows, aktifkan virtual environment dengan:

```powershell
.venv\Scripts\activate
```

Dokumentasi API:

`http://127.0.0.1:8001/docs`

Layanan ini membutuhkan database dan token Kilau Jangkau API yang valid pada `backend/.env`.

### 7.4 Machine Learning

Buka terminal baru dari direktori utama repository:

```bash
cd machine-learning
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install fastapi uvicorn pydantic pandas scikit-learn joblib
python3 -m uvicorn main:app --app-dir api --reload --host 127.0.0.1 --port 8002
```

Dokumentasi API:

`http://127.0.0.1:8002/docs`

Layanan prediksi menggunakan model yang telah disimpan di folder `machine-learning/hasil/`.

Pastikan `ML_API_URL` pada konfigurasi backend mengarah ke:

`http://127.0.0.1:8002`

## 8. Alur Integrasi Sistem

MATCHAMAZU mengintegrasikan beberapa komponen untuk mendukung proses pengelolaan pesanan dan analisis bisnis.

1. Pengguna berinteraksi dengan aplikasi melalui Frontend berbasis React.
2. Frontend mengirimkan permintaan terkait autentikasi, produk, dan transaksi ke Backend Express melalui REST API.
3. Backend memproses permintaan, mengelola autentikasi, dan menyimpan data transaksi serta produk ke database MySQL.
4. Untuk fitur **Tanya AI**, Frontend mengirimkan pertanyaan ke layanan Generative AI melalui API yang telah dikonfigurasi.
5. Layanan Generative AI memproses pertanyaan dan memanfaatkan data penjualan serta Kilau Jangkau API untuk menghasilkan jawaban dan insight bisnis.
6. Untuk fitur **Prediksi Transaksi**, Backend mengirimkan detail pesanan ke layanan Machine Learning setelah transaksi berhasil disimpan.
7. Layanan Machine Learning memproses data pesanan menggunakan model regresi dan mengembalikan estimasi total transaksi kepada Backend.
8. Hasil pemrosesan ditampilkan melalui Frontend sesuai respons dari layanan terkait.

## 9. Dokumentasi Tambahan

Dokumentasi teknis masing-masing komponen tersedia pada:

- `backend/README.md`
- `frontend/README.md`
- `generative-ai/README.md`
- `machine-learning/README.md`
- `docs/README.md`

Dokumentasi Data Science tersedia di dalam folder `data-science/`.

## 10. Tim Pengembang

MATCHAMAZU dikembangkan secara kolaboratif oleh tim capstone Asah 2026 dengan pembagian tanggung jawab pada bidang:

- Frontend Development
- Backend Development
- Data Science
- Machine Learning
- Generative AI

## 11. Tujuan Pengembangan

MATCHAMAZU bertujuan membantu UMKM Matchamazu mengelola aktivitas penjualan secara lebih terstruktur, meningkatkan efisiensi pencatatan transaksi, dan memanfaatkan teknologi kecerdasan buatan untuk mendukung analisis serta pengambilan keputusan bisnis.

---

**MATCHAMAZU — Digital Solution for UMKM Management**