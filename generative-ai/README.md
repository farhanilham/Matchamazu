
# Generative AI - Matchamazu

Folder ini digunakan untuk mengembangkan fitur Tanya AI yang membantu pemilik Matchamazu memahami kondisi bisnis dan penjualan berdasarkan dataset yang disediakan oleh tim Data Science.

## Tugas Ardellia

1. Menentukan dan menggunakan layanan Generative AI.
2. Mengintegrasikan Gemini API ke dalam aplikasi.
3. Membuat prompt agar AI memahami konteks bisnis Matchamazu.
4. Menghubungkan AI dengan dataset dan hasil analisis penjualan.
5. Mengembangkan fitur Tanya AI.
6. Mengembangkan REST API menggunakan FastAPI.
7. Menguji relevansi dan ketepatan jawaban AI.
8. Menangani input kosong, pertanyaan di luar konteks, dan data yang tidak tersedia.

## Teknologi dan Library

| Teknologi / Library | Kegunaan |
|---|---|
| Python | Bahasa pemrograman yang digunakan untuk mengembangkan fitur Generative AI. |
| Google Gemini API | Layanan Generative AI untuk menghasilkan jawaban berdasarkan konteks bisnis dan data penjualan Matchamazu. |
| google-genai | Library Python untuk mengakses dan mengintegrasikan Google Gemini API. |
| FastAPI | Framework Python untuk membangun REST API agar fitur Tanya AI dapat diakses oleh layanan lain. |
| Uvicorn | Server ASGI untuk menjalankan aplikasi FastAPI. |
| Pandas | Library untuk membaca, mengolah, dan menganalisis dataset penjualan. |
| OpenPyXL | Library untuk mendukung pembacaan file Excel melalui Pandas. |
| python-dotenv | Library untuk mengelola konfigurasi lingkungan, termasuk API Key melalui file `.env`. |
| Pydantic | Library untuk memvalidasi data masukan pada REST API. |

## Dataset

**Nama file:** `Dataset Matchamazu.xlsx`

Dataset ini merupakan dataset bersih hasil pengolahan tim Data Science yang digunakan sebagai sumber informasi penjualan untuk fitur Tanya AI.

Dataset terdiri dari dua lembar kerja (*worksheet*):
- `Transaksi_Bersih`
- `Detail_Pesanan_Bersih`

Dataset berisi 500 transaksi, dengan 485 transaksi selesai dan 15 transaksi dibatalkan. Ringkasan penjualan hanya menghitung transaksi yang berstatus selesai.

**Sumber:** Dataset internal yang disediakan oleh tim Data Science untuk proyek Capstone Matchamazu.

**Catatan:** Dataset yang digunakan merupakan data simulasi (*dummy*), bukan catatan transaksi aktual usaha Matchamazu. Dataset ini digunakan untuk mendukung pengembangan, pengolahan informasi penjualan, dan pengujian fitur Tanya AI.

## Sumber API, Teknologi, dan Data

**Dokumentasi teknologi dan library:**
- Python: https://docs.python.org/3/
- Google Gemini API: https://ai.google.dev/gemini-api/docs
- Google Gen AI SDK: https://googleapis.github.io/python-genai/
- FastAPI: https://fastapi.tiangolo.com/
- Uvicorn: https://www.uvicorn.org/
- Pandas: https://pandas.pydata.org/docs/
- OpenPyXL: https://openpyxl.readthedocs.io/
- python-dotenv: https://pypi.org/project/python-dotenv/
- Pydantic: https://docs.pydantic.dev/

**Sumber dataset:**
- Dataset internal hasil pengolahan tim Data Science Capstone Matchamazu.

## Contoh Pertanyaan

- Bagaimana perkembangan penjualan Matchamazu?
- Produk apa yang paling banyak terjual?
- Bagaimana kondisi omzet penjualan?
- Berapa rata-rata omzet per transaksi?

## Output

Layanan Tanya AI berbasis Gemini API yang dapat memberikan jawaban berdasarkan konteks bisnis dan ringkasan dataset penjualan Matchamazu melalui REST API.

## Pengujian Tanya AI

Pengujian dilakukan melalui REST API FastAPI menggunakan Swagger UI pada endpoint `POST /tanya-ai`. Pengujian berikut dilakukan menggunakan dataset final.

| No. | Pertanyaan | Hasil yang diharapkan | Hasil pengujian |
|---|---|---|---|
| 1 | Berapa total omzet Matchamazu? | Rp26.989.000 | Sesuai |
| 2 | Produk apa yang paling banyak terjual? | Blueberry Matcha Latte, 190 unit | Sesuai |
| 3 | Berapa omzet Matchamazu pada bulan Agustus 2026? | Rp8.808.000 | Sesuai |
| 4 | Metode pembayaran apa yang paling banyak digunakan pelanggan? | QRIS, 306 transaksi | Sesuai |
| 5 | Pada jam berapa transaksi Matchamazu paling ramai? | Pukul 14.00, 50 transaksi | Sesuai |
| 6 | Hari apa yang paling ramai transaksi? | Selasa, 80 transaksi | Sesuai |
| 7 | Tambahan apa yang paling populer? | Oatside, 204 unit | Sesuai |
| 8 | Berapa banyak transaksi yang dibatalkan? | 15 transaksi | Sesuai |
| 9 | Bagaimana perkembangan penjualan Matchamazu? | Ringkasan omzet Agustus–Oktober 2026 | Sesuai |
| 10 | Berapa rata-rata omzet per transaksi? | Rp55.647 | Sesuai |
| 11 | *(Input kosong)* | Pesan bahwa pertanyaan tidak boleh kosong | Sesuai |
| 12 | Siapa presiden pertama Indonesia? | Penolakan sopan karena pertanyaan di luar konteks penjualan Matchamazu | Sesuai |
| 13 | Berapa keuntungan bersih Matchamazu pada Oktober 2026? | Menjelaskan data biaya tidak tersedia dan menyampaikan omzet Oktober Rp9.997.000 | Sesuai |

Pengujian nomor 1–10 memeriksa jawaban berdasarkan ringkasan dataset. Pengujian nomor 11–13 memeriksa penanganan input kosong, pertanyaan di luar konteks, dan data yang tidak tersedia.

## Kendala Selama Pengembangan

Pada tahap pengembangan awal, ketika dataset yang digunakan belum final, layanan Gemini beberapa kali mengembalikan error `503 UNAVAILABLE` dengan pesan bahwa model sedang mengalami permintaan tinggi (*high demand*). Program melakukan percobaan ulang sebanyak dua kali. Jika layanan tetap gagal, fungsi Tanya AI mengembalikan pesan cadangan bahwa layanan AI sedang sibuk.

Setelah dataset final digunakan, pengujian ulang tidak lagi menunjukkan error 503 tersebut. Namun, tidak dapat dipastikan bahwa perubahan dataset merupakan penyebab hilangnya error, karena error 503 juga dapat berkaitan dengan ketersediaan layanan Gemini pada saat permintaan dikirim.

## Penanggung Jawab

Ardellia / Next Gen AI
