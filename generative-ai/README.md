# Generative AI – Matchamazu

**Capstone Project – Website Pengelolaan Pesanan UMKM Matchamazu**

Folder ini berisi pengembangan fitur **Tanya AI**, yaitu fitur berbasis Generative AI yang membantu pemilik UMKM Matchamazu memahami kondisi bisnis dan penjualan melalui interaksi menggunakan bahasa alami.

Fitur Tanya AI memungkinkan pengguna mengajukan pertanyaan mengenai penjualan, transaksi, produk, metode pembayaran, dan aktivitas bisnis lainnya. Sistem mengambil ringkasan transaksi dari database MySQL Matchamazu, menggabungkannya dengan hasil analisis dan konteks bisnis, kemudian menggunakan model Generative AI untuk menyusun jawaban.

Layanan dikembangkan menggunakan Python dan diintegrasikan dengan Backend Matchamazu melalui REST API.

## 1. Tujuan Pengembangan

1. Membantu pemilik Matchamazu memperoleh informasi bisnis melalui pertanyaan menggunakan bahasa alami.
2. Mempermudah pemahaman informasi penjualan dan transaksi.
3. Menghubungkan data transaksi dan hasil analisis dengan kemampuan Generative AI.
4. Menyediakan layanan REST API yang dapat diakses oleh Backend Matchamazu.
5. Menghasilkan jawaban berdasarkan konteks data bisnis yang tersedia.
6. Menangani pertanyaan kosong, kegagalan koneksi, dan respons layanan AI yang tidak sesuai.

## 2. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Python | Bahasa pemrograman utama. |
| Kilau Jangkau API | Layanan untuk mengakses model Generative AI. |
| DeepSeek V4.1 Flash | Model AI yang digunakan untuk menghasilkan jawaban. |
| FastAPI | Membangun REST API Tanya AI. |
| Uvicorn | Menjalankan server FastAPI. |
| Requests | Mengirim permintaan ke layanan AI. |
| Pandas | Pengolahan data. |
| OpenPyXL | Membaca file Excel pada proses pengolahan data yang menggunakannya. |
| MySQL Connector | Menghubungkan layanan dengan database MySQL. |
| python-dotenv | Membaca konfigurasi dari file `.env`. |
| Pydantic | Validasi data masukan API. |

## 3. Sumber Data

Fitur Tanya AI mengambil informasi penjualan dari database MySQL Matchamazu melalui file `data_penjualan.py`.

Database diakses menggunakan konfigurasi yang terdapat pada `backend/.env`.

Tabel database yang digunakan:

- **orders:** menyimpan informasi transaksi, status, total harga, waktu pesanan, tingkat, dan metode pembayaran.
- **order_details:** menyimpan detail produk dan kuantitas setiap pesanan.
- **products:** menyediakan informasi nama produk.

### 3.1 Pengolahan Data Penjualan

Data transaksi dan detail pesanan diambil menggunakan query SQL dengan relasi antar tabel. Selanjutnya, data dikelompokkan berdasarkan ID transaksi.

Sistem membedakan transaksi berdasarkan status:

- `completed`: transaksi selesai dan digunakan dalam perhitungan omzet.
- `cancelled`: transaksi dibatalkan dan dihitung sebagai informasi jumlah pembatalan.

### 3.2 Informasi yang Dihasilkan

Fungsi `ringkasan_penjualan()` menghasilkan ringkasan informasi yang meliputi:

1. Periode data transaksi.
2. Jumlah seluruh transaksi.
3. Jumlah transaksi selesai dan dibatalkan.
4. Total omzet dari transaksi selesai.
5. Rata-rata omzet per transaksi selesai.
6. Omzet penjualan per bulan.
7. Produk terlaris berdasarkan jumlah unit dan omzet produk.
8. Metode pembayaran berdasarkan jumlah transaksi.
9. Jam transaksi tersibuk.
10. Hari transaksi tersibuk.
11. Tambahan pesanan yang paling populer.
12. Tingkat pesanan berdasarkan jumlah unit.

Sistem menggunakan transaksi berstatus selesai sebagai dasar perhitungan omzet agar transaksi yang dibatalkan tidak ikut dihitung sebagai penjualan.

### 3.3 Data Grafik

Selain ringkasan teks, file `data_penjualan.py` menyediakan fungsi `data_grafik_omzet_bulanan()` untuk mengambil omzet bulanan dari database.

Informasi tersebut disusun dalam format data grafik batang (*bar chart*) yang berisi label bulan dan nilai omzet.

## 4. Alur Kerja Tanya AI

### 4.1 Pengambilan Data

Ketika pengguna mengajukan pertanyaan, sistem mengambil ringkasan penjualan dari database MySQL melalui fungsi `ringkasan_penjualan()`.

Jika data gagal diambil, sistem memberikan pesan bahwa data penjualan belum dapat dibaca.

### 4.2 Penyusunan Konteks Bisnis

Informasi yang digunakan untuk membentuk konteks pertanyaan meliputi:

- `KONTEKS_BISNIS` dari `prompt.py`.
- `HASIL_ANALISIS` dari `hasil_analisis.py`.
- Ringkasan transaksi dari `data_penjualan.py`.
- Pertanyaan yang dikirimkan pengguna.

Informasi tersebut digabungkan sebelum dikirim ke layanan Generative AI.

### 4.3 Pemrosesan Generative AI

Sistem menggunakan Kilau Jangkau API untuk mengakses model:

`deepseek/free-v4.1-flash:uncensored`

Pertanyaan dan konteks bisnis dikirim melalui endpoint chat completions menggunakan format pesan system dan user.

Model kemudian menghasilkan jawaban dalam bahasa alami berdasarkan konteks yang diberikan.

### 4.4 Penanganan Kesalahan

Pada proses pemanggilan layanan AI, sistem menerapkan beberapa mekanisme:

- Memeriksa apakah pertanyaan kosong.
- Memeriksa ketersediaan token API.
- Menggunakan timeout selama 60 detik.
- Melakukan maksimal dua kali percobaan permintaan.
- Memberikan jeda sebelum percobaan ulang.
- Menangani kesalahan HTTP, timeout, dan kegagalan koneksi.
- Memberikan pesan alternatif apabila layanan AI tidak dapat menghasilkan jawaban.

## 5. Konfigurasi API

Tanya AI menggunakan Kilau Jangkau API dengan konfigurasi berikut:

**Model:**

`deepseek/free-v4.1-flash:uncensored`

**Endpoint:**

`https://ai-kilau.jangkau.online/v1/chat/completions`

Token API disimpan menggunakan variabel:

`KILAU_JANGKAU_TOKEN`

File `main.py` membaca konfigurasi dari:

`backend/.env`

Contoh konfigurasi:

```env
KILAU_JANGKAU_TOKEN=isi_token_api
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password_database
DB_NAME=matchamazu_db
DB_PORT=3306
```

Nilai di atas hanya contoh format konfigurasi. Sesuaikan dengan lingkungan database masing-masing.

**Keamanan konfigurasi:**

- Jangan mengunggah file `.env` ke GitHub.
- Jangan menuliskan token API atau password database secara langsung di source code.
- Pastikan file `.env` masuk ke `.gitignore`.
- Gunakan token dan kredensial database yang valid pada lingkungan lokal.

## 6. Instalasi dan Persiapan Lingkungan

Pastikan Python dan MySQL sudah tersedia serta database Matchamazu dapat diakses.

Masuk ke folder proyek:

```bash
cd generative-ai
```

Buat virtual environment:

```bash
python -m venv .venv
```

Aktifkan virtual environment pada macOS/Linux:

```bash
source .venv/bin/activate
```

Pada Windows:

```powershell
.venv\Scripts\activate
```

Instal dependency:

```bash
pip install -r requirements.txt
```

Pastikan konfigurasi database dan token API sudah tersedia pada `backend/.env`.

**Catatan instalasi:** `data_penjualan.py` membutuhkan paket `mysql-connector-python`. Pastikan paket tersebut juga terpasang sebelum menjalankan layanan.

## 7. Menjalankan REST API

Berdasarkan struktur source code, layanan FastAPI dijalankan melalui file `api.py`.

Dari folder `generative-ai`, jalankan:

```bash
uvicorn api:app --reload --host 127.0.0.1 --port 8001
```

Jika berhasil, layanan berjalan pada:

`http://127.0.0.1:8001`

Dokumentasi API dan pengujian melalui Swagger UI:

`http://127.0.0.1:8001/docs`

## 8. Endpoint Tanya AI

Endpoint layanan:

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/tanya-ai` | Memproses pertanyaan pengguna dan menghasilkan jawaban AI. |

Contoh request:

```json
{
  "pertanyaan": "Berapa total omzet Matchamazu?"
}
```

Contoh bentuk respons:

```json
{
  "jawaban": "Total omzet berdasarkan transaksi selesai adalah ..."
}
```

Respons di atas merupakan ilustrasi format. Isi jawaban bergantung pada data database dan hasil pemrosesan model AI.

## 9. Integrasi dengan Frontend Matchamazu

Layanan Tanya AI diintegrasikan langsung dengan aplikasi Frontend Matchamazu menggunakan REST API FastAPI.

Alur integrasi:

1. Pengguna membuka menu Tanya AI pada aplikasi Matchamazu.
2. Pengguna memasukkan pertanyaan melalui antarmuka chat.
3. Frontend mengirimkan pertanyaan ke layanan FastAPI menggunakan HTTP POST.
4. FastAPI mengambil ringkasan penjualan dari database MySQL.
5. Sistem menggabungkan data transaksi, hasil analisis, dan konteks bisnis.
6. Pertanyaan beserta konteks dikirim ke Kilau Jangkau API untuk diproses oleh model Generative AI.
7. Model menghasilkan jawaban berdasarkan konteks yang diberikan.
8. FastAPI mengembalikan jawaban dan data grafik kepada Frontend.
9. Frontend menampilkan jawaban dalam antarmuka chat dan grafik apabila tersedia.

**Endpoint Frontend ke layanan Generative AI:**

`POST /tanya-ai`

**Alamat layanan Generative AI:**

`https://generous-abundance-production-833e681a.up.railway.app`

Integrasi dilakukan menggunakan Axios melalui konfigurasi `aiApi` pada file `services/api.js`.

Respons layanan dapat berisi:
- `jawaban`: teks jawaban yang dihasilkan model AI.
- `grafik`: data grafik yang dapat ditampilkan pada antarmuka pengguna.

## 10. Contoh Pertanyaan

Pengguna dapat mengajukan pertanyaan terkait informasi yang tersedia pada data penjualan, seperti:

- Bagaimana perkembangan penjualan Matchamazu?
- Produk apa yang paling banyak terjual?
- Berapa total omzet Matchamazu?
- Metode pembayaran apa yang paling banyak digunakan?
- Pada jam berapa transaksi paling ramai?
- Hari apa yang memiliki transaksi terbanyak?
- Berapa rata-rata omzet per transaksi?
- Tambahan pesanan apa yang paling populer?
- Bagaimana omzet penjualan setiap bulan?

Pertanyaan yang membutuhkan informasi di luar data yang tersedia perlu dijawab dengan menjelaskan keterbatasan informasi tersebut.

## 11. Pengujian Tanya AI

Pengujian fitur dilakukan untuk memastikan sistem dapat mengambil data penjualan, memproses pertanyaan, dan menghasilkan jawaban melalui layanan Generative AI.

Beberapa aspek yang perlu diuji meliputi:

1. Pertanyaan mengenai total omzet.
2. Pertanyaan mengenai produk terlaris.
3. Pertanyaan mengenai metode pembayaran.
4. Pertanyaan mengenai jam dan hari transaksi tersibuk.
5. Pertanyaan mengenai transaksi yang dibatalkan.
6. Pertanyaan kosong.
7. Pertanyaan di luar konteks bisnis Matchamazu.
8. Kondisi ketika database tidak dapat diakses.
9. Kondisi ketika token API tidak tersedia atau layanan AI gagal diakses.

Hasil pengujian dicatat berdasarkan respons aktual yang diterima dari sistem.

## 12. Struktur Folder

```text
generative-ai/
├── .gitignore
├── Dataset Matchamazu.xlsx
├── Matchamazu_Clean_Dataset.xlsx
├── README.md
├── api.py
├── data_penjualan.py
├── hasil_analisis.py
├── main.py
├── prompt.py
└── requirements.txt
```

File dataset Excel yang tersedia di folder digunakan sesuai kebutuhan pengolahan dan analisis proyek. Sumber data runtime pada `data_penjualan.py` adalah database MySQL.

## 13. Keterbatasan Sistem

1. Jawaban AI bergantung pada data transaksi yang tersedia di database.
2. Sistem membutuhkan koneksi database MySQL yang aktif.
3. Layanan membutuhkan koneksi internet dan token Kilau Jangkau API yang valid.
4. Model dapat menghasilkan jawaban yang kurang tepat sehingga hasilnya tetap perlu diperiksa terhadap data sumber.
5. Informasi yang tidak tersimpan dalam database tidak dapat dihitung secara akurat hanya dari ringkasan penjualan.
6. Ringkasan transaksi yang digunakan mencerminkan kondisi database ketika permintaan diproses.

## 14. Output Pengerjaan

Hasil pengembangan fitur Generative AI meliputi:

1. Fitur Tanya AI berbasis Python.
2. Integrasi model DeepSeek melalui Kilau Jangkau API.
3. Mekanisme pengambilan ringkasan transaksi dari database MySQL.
4. Pengolahan konteks bisnis dan hasil analisis.
5. Layanan REST API untuk fitur Tanya AI.
6. Integrasi dengan Backend Matchamazu.
7. Dokumentasi konfigurasi, instalasi, dan penggunaan layanan.

## 15. Penanggung Jawab

- **Nama:** Ardellia
- **Divisi:** Next Gen AI / Generative AI
- **Proyek:** Matchamazu
- **Fokus Pengerjaan:** Pengembangan Tanya AI, pengolahan konteks data penjualan, integrasi model Generative AI, pembuatan REST API, dan integrasi dengan Backend Matchamazu.
