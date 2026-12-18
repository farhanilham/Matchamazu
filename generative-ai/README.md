# Generative AI – Matchamazu

Folder ini berisi pengembangan fitur **Tanya AI**, yaitu fitur berbasis Generative AI yang membantu pemilik UMKM Matchamazu memahami kondisi bisnis dan penjualan melalui interaksi menggunakan bahasa alami.

Fitur Tanya AI dikembangkan agar pengguna dapat mengajukan pertanyaan seputar penjualan, transaksi, produk, dan aktivitas bisnis. Sistem akan mengolah informasi dari dataset yang disediakan oleh tim Data Science, kemudian menggunakan model Generative AI untuk menyusun jawaban berdasarkan konteks data tersebut.

Pengembangan dilakukan menggunakan Python dan FastAPI, dengan layanan model AI dari Kilau Jangkau API. Layanan Tanya AI kemudian diintegrasikan dengan Backend Matchamazu agar dapat digunakan melalui aplikasi utama.

## 1. Tujuan Pengembangan

Pengembangan fitur Tanya AI memiliki beberapa tujuan:

1. Membantu pemilik Matchamazu memperoleh informasi bisnis melalui pertanyaan menggunakan bahasa alami.
2. Mempermudah pengguna memahami ringkasan dan kondisi penjualan.
3. Menghubungkan informasi dari dataset dengan kemampuan Generative AI untuk menghasilkan jawaban yang mudah dipahami.
4. Menyediakan layanan REST API yang dapat diakses oleh Backend Matchamazu.
5. Menguji kemampuan AI dalam menjawab pertanyaan yang relevan dengan data bisnis serta menangani pertanyaan di luar konteks.

## 2. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Python | Bahasa pemrograman utama untuk pengembangan layanan AI. |
| Kilau Jangkau API | Layanan untuk mengakses model Generative AI. |
| DeepSeek V4.1 Flash | Model AI yang digunakan untuk menghasilkan jawaban. |
| FastAPI | Membangun REST API untuk fitur Tanya AI. |
| Uvicorn | Menjalankan server FastAPI. |
| Pandas | Membaca dan mengolah dataset penjualan. |
| OpenPyXL | Membaca file Excel. |
| Requests | Mengirim permintaan ke layanan AI. |
| python-dotenv | Membaca konfigurasi dari file `.env`. |
| Pydantic | Memvalidasi data masukan API. |

## 3. Dataset

Dataset yang digunakan merupakan data simulasi (*dummy*) hasil pengolahan tim Data Science untuk kebutuhan pengembangan dan pengujian fitur Tanya AI pada proyek Capstone Matchamazu.

File dataset yang digunakan:

- `Dataset Matchamazu.xlsx`
- `Matchamazu_Clean_Dataset.xlsx`

Dataset memiliki lembar kerja transaksi dan detail pesanan yang digunakan sebagai sumber informasi dalam menjawab pertanyaan pengguna.

Ringkasan penjualan hanya menghitung transaksi dengan status selesai agar transaksi yang dibatalkan tidak ikut dihitung sebagai penjualan.

### 3.1 Informasi Dataset

Berdasarkan dataset pengujian:

| Informasi | Jumlah |
|---|---:|
| Total transaksi | 500 |
| Transaksi selesai | 485 |
| Transaksi dibatalkan | 15 |
| Periode data | 1 Agustus–31 Oktober 2026 |

**Catatan:** Dataset tersebut merupakan data simulasi, bukan catatan transaksi aktual usaha Matchamazu. Oleh karena itu, hasil jawaban Tanya AI digunakan untuk pengujian fitur dan tidak dapat dianggap sebagai laporan kondisi bisnis aktual.

## 4. Alur Pengembangan Tanya AI

Pengembangan fitur Tanya AI dilakukan melalui beberapa tahapan berikut.

### 4.1 Persiapan Dataset

Dataset disiapkan sebagai sumber informasi bisnis yang akan digunakan oleh sistem Tanya AI.

Tahapan yang dilakukan meliputi:

1. Menentukan file dataset yang digunakan.
2. Membaca dataset Excel menggunakan Pandas dan OpenPyXL.
3. Memeriksa lembar kerja transaksi dan detail pesanan.
4. Mengolah informasi yang dibutuhkan untuk menjawab pertanyaan pengguna.
5. Memastikan perhitungan ringkasan penjualan menggunakan transaksi berstatus selesai.

### 4.2 Pengolahan Informasi Bisnis

Informasi dari dataset digunakan untuk menyediakan konteks jawaban bagi model Generative AI.

Informasi yang dapat digunakan mencakup:

- Ringkasan total transaksi dan penjualan.
- Informasi produk yang terjual.
- Metode pembayaran.
- Waktu transaksi.
- Jumlah transaksi selesai dan dibatalkan.
- Informasi lain yang tersedia pada dataset.

Pengolahan ini bertujuan agar jawaban AI memiliki dasar informasi dari dataset, bukan hanya menghasilkan jawaban umum berdasarkan pengetahuan model.

### 4.3 Integrasi Generative AI

Tanya AI menggunakan Kilau Jangkau API untuk mengakses model:

`deepseek/deepseek-v4.1-flash:uncensored`

Pertanyaan pengguna dan konteks informasi bisnis dikirimkan ke layanan model AI untuk menghasilkan jawaban.

Model Generative AI bertugas menyusun jawaban dalam bahasa alami sehingga informasi bisnis lebih mudah dipahami pengguna.

### 4.4 Pembuatan REST API

FastAPI digunakan untuk membangun layanan yang menghubungkan aplikasi dengan fitur Tanya AI.

Endpoint utama yang disediakan:

`POST /tanya-ai`

Endpoint menerima pertanyaan pengguna, memproses permintaan, dan mengembalikan jawaban dalam format JSON.

### 4.5 Integrasi dengan Backend

Layanan FastAPI dihubungkan dengan Backend Matchamazu yang menggunakan Express.js.

Backend meneruskan pertanyaan dari aplikasi ke layanan Tanya AI, kemudian mengembalikan jawaban yang diterima kepada aplikasi utama.

### 4.6 Pengujian dan Validasi

Pengujian dilakukan untuk memastikan layanan dapat menerima pertanyaan, memproses informasi dataset, menghasilkan jawaban, dan menangani input yang tidak sesuai.

Pengujian juga mencakup pertanyaan di luar konteks bisnis serta pertanyaan yang membutuhkan informasi yang tidak tersedia pada dataset.

## 5. Konfigurasi API

Fitur Tanya AI menggunakan Kilau Jangkau API dengan model:

`deepseek/deepseek-v4.1-flash:uncensored`

Endpoint layanan AI:

`https://kilau.jangkau.online/v1/chat/completions`

Token API disimpan pada file konfigurasi `.env` dan dibaca menggunakan python-dotenv.

Variabel konfigurasi:

```env
KILAU_JANGKAU_TOKEN=isi_token_api
```

**Keamanan API:**

- Jangan mengunggah file `.env` ke GitHub.
- Jangan menuliskan token API secara langsung di dalam source code.
- Pastikan file `.env` tercantum dalam `.gitignore`.
- Gunakan token API masing-masing pada lingkungan lokal.

## 6. Instalasi dan Persiapan Lingkungan

Pastikan Python sudah terpasang pada perangkat.

Dari folder utama proyek, masuk ke direktori Generative AI:

```bash
cd generative-ai
```

Buat virtual environment:

```bash
python3 -m venv .venv
```

Aktifkan virtual environment:

```bash
source .venv/bin/activate
```

Pada Windows, gunakan:

```bash
.venv\Scripts\activate
```

Instal seluruh dependency:

```bash
pip install -r requirements.txt
```

Pastikan konfigurasi token API dan lokasi dataset sudah sesuai dengan konfigurasi yang digunakan pada source code.

## 7. Menjalankan REST API

Pastikan terminal berada di folder `generative-ai` dan virtual environment sudah aktif.

Jalankan layanan FastAPI:

```bash
uvicorn api:app --reload --host 127.0.0.1 --port 8001
```

Jika berhasil, layanan Tanya AI dapat diakses melalui:

`http://127.0.0.1:8001`

Dokumentasi dan pengujian endpoint tersedia melalui Swagger UI:

`http://127.0.0.1:8001/docs`

### 7.1 Endpoint Tanya AI

**Method:** POST

**Endpoint:**

`/tanya-ai`

Contoh input:

```json
{
  "pertanyaan": "Berapa total omzet Matchamazu?"
}
```

Contoh format respons:

```json
{
  "jawaban": "..."
}
```

## 8. Integrasi dengan Backend Matchamazu

Fitur Tanya AI diintegrasikan dengan Backend Express agar dapat diakses melalui aplikasi utama.

Alur integrasi:

1. Pengguna memasukkan pertanyaan melalui fitur Tanya AI pada aplikasi.
2. Frontend mengirimkan pertanyaan ke Backend Matchamazu.
3. Backend meneruskan pertanyaan ke layanan FastAPI.
4. FastAPI mengolah informasi berdasarkan dataset dan mengirimkan konteks ke layanan Generative AI.
5. Model AI menghasilkan jawaban.
6. FastAPI mengembalikan jawaban kepada Backend.
7. Backend meneruskan jawaban kepada Frontend untuk ditampilkan kepada pengguna.

Endpoint pada Backend:

`POST /api/tanya-ai`

Endpoint layanan FastAPI:

`http://127.0.0.1:8001/tanya-ai`

Endpoint Backend menggunakan autentikasi pengguna aplikasi sesuai mekanisme autentikasi Matchamazu.

## 9. Contoh Pertanyaan Tanya AI

Pengguna dapat mengajukan pertanyaan seputar informasi bisnis yang tersedia pada dataset, seperti:

- Bagaimana perkembangan penjualan Matchamazu?
- Produk apa yang paling banyak terjual?
- Berapa total omzet Matchamazu?
- Metode pembayaran apa yang paling banyak digunakan?
- Pada jam berapa transaksi paling ramai?
- Berapa rata-rata omzet per transaksi?
- Berapa jumlah transaksi yang dibatalkan?

Pertanyaan yang membutuhkan informasi di luar dataset, seperti biaya operasional atau keuntungan bersih, perlu ditangani dengan menjelaskan bahwa informasi tersebut belum tersedia.

## 10. Pengujian Tanya AI

Pengujian dilakukan melalui Swagger UI pada endpoint `POST /tanya-ai` menggunakan dataset final yang disiapkan untuk pengujian.

Pengujian bertujuan memastikan sistem dapat memberikan jawaban sesuai informasi yang tersedia pada dataset.

### 10.1 Hasil Pengujian

Berikut beberapa hasil pengujian yang telah dilaporkan:

| Pertanyaan | Hasil yang diharapkan | Hasil Pengujian |
|---|---|---|
| Berapa total omzet Matchamazu? | Rp26.989.000 | Sesuai |
| Produk apa yang paling banyak terjual? | Blueberry Matcha Latte, 190 unit | Sesuai |
| Metode pembayaran paling banyak digunakan? | QRIS, 306 transaksi | Sesuai |
| Jam transaksi paling ramai? | Pukul 14.00, 50 transaksi | Sesuai |
| Berapa transaksi yang dibatalkan? | 15 transaksi | Sesuai |
| Berapa keuntungan bersih Oktober 2026? | Menjelaskan bahwa data biaya tidak tersedia | Sesuai |

### 10.2 Pengujian Input dan Konteks

Selain pertanyaan terkait informasi penjualan, pengujian juga mencakup:

1. Input pertanyaan kosong.
2. Pertanyaan yang tidak berkaitan dengan bisnis Matchamazu.
3. Pertanyaan yang membutuhkan informasi yang tidak tersedia pada dataset.
4. Kesesuaian format respons API.
5. Kemampuan layanan dalam mengembalikan jawaban kepada Backend.

Pengujian tersebut dilakukan untuk memeriksa perilaku layanan ketika menerima berbagai jenis masukan.

## 11. Keterbatasan Sistem

Fitur Tanya AI memiliki beberapa keterbatasan:

1. Jawaban bergantung pada informasi yang tersedia dalam dataset.
2. Dataset yang digunakan merupakan data simulasi, bukan transaksi aktual UMKM Matchamazu.
3. Sistem belum dapat memberikan informasi yang tidak tersedia pada dataset, seperti biaya operasional dan keuntungan bersih.
4. Jawaban yang dihasilkan model Generative AI tetap perlu diperiksa kesesuaiannya dengan sumber data.
5. Layanan membutuhkan koneksi internet dan token API yang valid untuk mengakses model AI eksternal.

## 12. Output Pengerjaan

Hasil pengembangan fitur Generative AI meliputi:

1. Layanan Tanya AI berbasis Python dan FastAPI.
2. Integrasi Kilau Jangkau API dengan model DeepSeek V4.1 Flash.
3. Mekanisme pembacaan dan pengolahan dataset Excel.
4. Endpoint REST API `POST /tanya-ai`.
5. Integrasi layanan Tanya AI dengan Backend Express Matchamazu.
6. Dokumentasi penggunaan dan konfigurasi API.
7. Hasil pengujian fitur Tanya AI melalui Swagger UI.

## 13. Penanggung Jawab

- **Nama:** Ardellia
- **Divisi:** Next Gen AI / Generative AI
- **Proyek:** Matchamazu
- **Fokus Pengerjaan:** Pengembangan fitur Tanya AI, pengolahan konteks dataset, integrasi model Generative AI, pembuatan REST API, dan integrasi dengan Backend Matchamazu.
