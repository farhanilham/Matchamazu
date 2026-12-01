# Generative AI - Matchamazu

Folder ini digunakan untuk mengembangkan fitur Tanya AI yang membantu pemilik Matchamazu memahami kondisi bisnis dan penjualan berdasarkan dataset yang telah disediakan oleh tim Data Science.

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

**Nama file:** `Matchamazu_Clean_Dataset.xlsx`

Dataset ini merupakan dataset bersih hasil pengolahan tim Data Science yang digunakan sebagai sumber informasi penjualan untuk fitur Tanya AI.

Dataset terdiri dari dua lembar kerja (*worksheet*):
- `Transactions_Clean`
- `Order_Items_Clean`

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

## Penanggung Jawab

Ardellia / Next Gen AI