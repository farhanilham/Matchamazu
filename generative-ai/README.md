# Generative AI – Matchamazu

Folder ini berisi pengembangan fitur **Tanya AI**, yaitu fitur yang membantu pemilik Matchamazu memahami kondisi bisnis dan penjualan berdasarkan dataset yang disediakan oleh tim Data Science.

Folder ini digunakan untuk mengembangkan fitur Tanya AI yang membantu pemilik Matchamazu memahami kondisi bisnis dan penjualan berdasarkan dataset yang disediakan oleh tim Data Science.
## 1. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Python | Bahasa pemrograman |
| Kilau Jangkau API | Layanan untuk mengakses model Generative AI |
| DeepSeek V4.1 Flash | Model AI yang digunakan untuk menghasilkan jawaban |
| FastAPI | Membangun REST API |
| Uvicorn | Menjalankan server FastAPI |
| Pandas | Membaca dan mengolah dataset |
| OpenPyXL | Membaca file Excel |
| Requests | Mengirim permintaan ke layanan AI |
| python-dotenv | Membaca konfigurasi dari file `.env` |
| Pydantic | Memvalidasi data masukan API |

## 2. Dataset

Dataset yang digunakan merupakan data simulasi (*dummy*) hasil pengolahan tim Data Science untuk proyek Capstone Matchamazu.

File dataset:
- `Dataset Matchamazu.xlsx`
- `Matchamazu_Clean_Dataset.xlsx`

Dataset memiliki lembar kerja transaksi dan detail pesanan. Ringkasan penjualan hanya menghitung transaksi yang berstatus selesai.

Berdasarkan dataset pengujian:
- Total transaksi: 500
- Transaksi selesai: 485
- Transaksi dibatalkan: 15
- Periode data: 1 Agustus–31 Oktober 2026

**Catatan:** Dataset bukan catatan transaksi aktual usaha Matchamazu.

## 3. Konfigurasi API

Fitur Tanya AI menggunakan Kilau Jangkau API dengan model:

`deepseek/deepseek-v4.1-flash:uncensored`

Endpoint API:

`https://kilau.jangkau.online/v1/chat/completions`

Token API disimpan di file `backend/.env` menggunakan variabel:

`KILAU_JANGKAU_TOKEN=isi_token_api`

Jangan mengunggah file `.env` atau membagikan token API ke publik. File tersebut harus tetap diabaikan oleh Git.

## 4. Instalasi

Pastikan Python sudah terpasang.

Dari folder utama proyek, jalankan:

```bash
cd generative-ai
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Pastikan file `backend/.env` sudah memiliki token API dengan nama variabel yang sesuai.

## 5. Menjalankan REST API

Pastikan terminal berada di folder `generative-ai` dan virtual environment sudah aktif.

Jalankan:

```bash
uvicorn api:app --reload --host 127.0.0.1 --port 8001
```

Jika berhasil, layanan Tanya AI berjalan pada:

`http://127.0.0.1:8001`

Dokumentasi dan pengujian API dapat diakses melalui Swagger UI:

`http://127.0.0.1:8001/docs`

Endpoint Tanya AI:

`POST /tanya-ai`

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

## 6. Integrasi dengan Backend

Backend Express menghubungkan aplikasi utama dengan layanan FastAPI melalui endpoint:

`POST /api/tanya-ai`

Backend meneruskan pertanyaan ke layanan FastAPI pada:

`http://127.0.0.1:8001/tanya-ai`

Endpoint backend menggunakan autentikasi pengguna aplikasi.

## 7. Contoh Pertanyaan

- Bagaimana perkembangan penjualan Matchamazu?
- Produk apa yang paling banyak terjual?
- Berapa total omzet Matchamazu?
- Metode pembayaran apa yang paling banyak digunakan?
- Pada jam berapa transaksi paling ramai?
- Berapa rata-rata omzet per transaksi?

## 8. Pengujian Tanya AI

Pengujian dilakukan melalui Swagger UI pada endpoint `POST /tanya-ai` menggunakan dataset final.

Beberapa hasil pengujian:

| Pertanyaan | Hasil yang diharapkan | Hasil |
|---|---|---|
| Berapa total omzet Matchamazu? | Rp26.989.000 | Sesuai |
| Produk apa yang paling banyak terjual? | Blueberry Matcha Latte, 190 unit | Sesuai |
| Metode pembayaran paling banyak digunakan? | QRIS, 306 transaksi | Sesuai |
| Jam transaksi paling ramai? | Pukul 14.00, 50 transaksi | Sesuai |
| Berapa transaksi yang dibatalkan? | 15 transaksi | Sesuai |
| Berapa keuntungan bersih Oktober 2026? | Menjelaskan bahwa data biaya tidak tersedia | Sesuai |

Pengujian juga mencakup input kosong dan pertanyaan di luar konteks bisnis Matchamazu.

## 9. Penanggung Jawab

Ardellia – Next Gen AI