# MATCHAMAZU
### Website Pengelolaan Pesanan UMKM Matchamazu

## 1. Deskripsi Proyek
MATCHAMAZU merupakan aplikasi berbasis web yang dikembangkan untuk membantu pengelolaan operasional UMKM Matchamazu, khususnya dalam proses transaksi penjualan, pengelolaan produk, pencatatan pesanan, dan analisis penjualan.

Aplikasi ini dilengkapi dengan fitur Generative AI untuk membantu pengguna memperoleh informasi dan insight berdasarkan data penjualan.

## 2. Fitur Utama
- **Kasir (Point of Sale):** Mengelola transaksi dan pesanan pelanggan.
- **Riwayat Transaksi:** Menampilkan catatan transaksi yang telah dilakukan.
- **Manajemen Produk:** Mengelola data produk.
- **Analitik Penjualan:** Menampilkan informasi dan ringkasan penjualan.
- **Tanya AI:** Membantu menganalisis data penjualan melalui Generative AI.
- **Pengaturan:** Mengelola pengaturan aplikasi.

## 3. Teknologi yang Digunakan
| Bagian | Teknologi |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Generative AI | Python, FastAPI, DeepSeek API |
| Data Science | Python dan Machine Learning |
| Version Control | Git dan GitHub |

## 4. Struktur Repository
```text
Matchamazu/
├── backend/
├── data-science/
├── docs/
├── frontend/
├── generative-ai/
├── machine-learning/
└── README.md
```

## 5. Persiapan Instalasi
Pastikan perangkat telah memiliki:
- Node.js dan npm
- Python
- MySQL
- Git

Clone repository:

```bash
git clone https://github.com/farhanilham/Matchamazu.git
cd Matchamazu
```

## 6. Menjalankan Aplikasi
Aplikasi terdiri dari beberapa bagian yang dijalankan secara terpisah:

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

**Backend**
```bash
cd backend
npm install
```
Jalankan backend menggunakan script yang tersedia pada `package.json`.

**Generative AI**
```bash
cd generative-ai
```
Instal dependensi Python sesuai file konfigurasi yang tersedia, kemudian jalankan layanan sesuai konfigurasi proyek.

**Database**

Buat database MySQL dan sesuaikan konfigurasi koneksi berdasarkan file `.env.example`.

## 7. Konfigurasi Environment
Buat file `.env` berdasarkan template `.env.example` pada masing-masing layanan yang membutuhkannya.

Isi konfigurasi menggunakan kredensial milik masing-masing pengguna. Jangan mengunggah API key, password, atau informasi rahasia ke repository publik.

## 8. Tim Pengembang
Proyek MATCHAMAZU dikembangkan secara kolaboratif oleh tim capstone dengan pembagian tanggung jawab pada bidang frontend, backend, data science, machine learning, dan Generative AI.

## 9. Tujuan Pengembangan
Mengembangkan solusi digital yang dapat membantu UMKM Matchamazu mengelola aktivitas penjualan secara lebih terstruktur, mempermudah pencatatan transaksi, serta memanfaatkan teknologi kecerdasan buatan untuk mendukung analisis bisnis.

---
**MATCHAMAZU — Digital Solution for UMKM Management**
