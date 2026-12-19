# Machine Learning – Matchamazu

**Capstone Project – Website Pengelolaan Pesanan UMKM Matchamazu**

Folder ini berisi pengembangan model Machine Learning untuk memperkirakan total nilai transaksi berdasarkan informasi detail pesanan. Model disediakan melalui layanan FastAPI agar dapat diakses oleh Backend Matchamazu.

## 1. Tujuan Pengembangan

1. Memeriksa dan menyiapkan data transaksi untuk pemodelan.
2. Mengembangkan fitur dari detail item pesanan.
3. Membandingkan beberapa algoritma regresi.
4. Mengevaluasi hasil prediksi menggunakan metrik regresi.
5. Menyimpan model terpilih dan menyediakan endpoint prediksi.
6. Mengintegrasikan layanan prediksi dengan Backend Matchamazu.

## 2. Dataset dan Target Prediksi

Dataset sumber berada di `dataset/Dataset Matchamazu.xlsx`. Dataset tersebut digunakan bersama hasil pengolahan fitur pada `hasil/dataset_fitur_detail.xlsx`.

Target prediksi adalah `Total_Transaksi`, yaitu nilai total transaksi. Pada proses pemilihan model, data transaksi berstatus `Selesai` digunakan dan fitur transaksi digabungkan berdasarkan `ID_Transaksi`.

## 3. Tahapan Pengerjaan

### 3.1 Pemeriksaan dan Eksplorasi Data

Pemeriksaan dilakukan terhadap struktur dataset, nama kolom, tipe data, kelengkapan nilai, status pesanan, distribusi target, nilai transaksi, serta kemungkinan anomali dan outlier. Notebook terkait tersedia di folder `notebooks/`.

### 3.2 Data Preparation dan Pemeriksaan Anomali

Data dipersiapkan agar dapat digunakan dalam proses training. Tahapan yang terdokumentasi mencakup pemeriksaan nilai kosong, duplikasi, transaksi bernilai negatif, distribusi target, serta identifikasi outlier menggunakan pendekatan Interquartile Range (IQR).

Penanganan outlier dipertimbangkan berdasarkan karakteristik transaksi, bukan menghapus nilai secara otomatis.

### 3.3 Feature Engineering

Informasi detail pesanan diolah menjadi fitur yang mewakili karakteristik transaksi, antara lain:

- Jumlah baris/item dalam pesanan.
- Total kuantitas pesanan.
- Jumlah produk unik.
- Jumlah tingkat/grade unik.
- Jumlah baris pesanan yang memiliki tambahan.
- Indikator kategori produk, tingkat, dan tambahan.
- Jam, hari dalam minggu, dan bulan transaksi.
- Metode pembayaran.

Fitur tersebut disiapkan agar model dapat mempelajari hubungan antara karakteristik pesanan dan nilai total transaksi.

### 3.4 Pengembangan dan Perbandingan Model

Tiga algoritma regresi diuji:

- **Linear Regression:** model regresi linear sebagai pendekatan pembanding.
- **Random Forest Regressor:** model ensemble berbasis decision tree.
- **Gradient Boosting Regressor:** model ensemble yang dibangun secara bertahap untuk memperbaiki kesalahan prediksi.

Eksperimen juga mencakup baseline, fitur tambahan, penggunaan status pesanan, penanganan outlier, serta pengembangan fitur detail.

### 3.5 Evaluasi dan Pemilihan Model

Model dibandingkan menggunakan metrik berikut:

- **MAE (Mean Absolute Error):** rata-rata selisih absolut nilai aktual dan prediksi.
- **RMSE (Root Mean Squared Error):** ukuran kesalahan prediksi yang memberi penalti lebih besar pada kesalahan besar.
- **R² Score:** ukuran kemampuan model menjelaskan variasi target.

Berdasarkan file `hasil/perbandingan_model_fitur_detail_valid.xlsx` dan `hasil/pemilihan_model_terbaik.xlsx`, hasil perbandingan model fitur detail adalah:

| Model | MAE | RMSE | R² |
|---|---:|---:|---:|
| Linear Regression | 2.730,02 | 4.216,93 | 0,9820 |
| Gradient Boosting | 3.024,19 | 4.980,78 | 0,9749 |
| Random Forest | 3.672,58 | 6.358,88 | 0,9591 |

Berdasarkan hasil tersebut, **Linear Regression** dipilih sebagai model tersimpan pada `hasil/model_terbaik_matchamazu.joblib`.

**Catatan interpretasi:** Hasil di atas berasal dari eksperimen fitur detail dan berbeda dari eksperimen penanganan outlier yang dicatat pada `hasil/ringkasan_hasil_eksperimen.md`. Pada eksperimen outlier terpisah, Linear Regression memperoleh MAE 26.034,77, RMSE 31.426,07, dan R² -0,0053.

Kedua hasil tersebut tidak boleh dicampur karena berasal dari rangkaian eksperimen yang berbeda. Daftar fitur pada `hasil/validasi_daftar_fitur_model.xlsx` juga masih menandai sumber input fitur sebagai hal yang perlu divalidasi.

Karena itu, hasil evaluasi belum dengan sendirinya membuktikan performa yang sama pada seluruh pesanan operasional. Pengujian dengan data baru tetap diperlukan.

### 3.6 Penyimpanan dan Integrasi Model

Model terpilih disimpan menggunakan Joblib dalam file `hasil/model_terbaik_matchamazu.joblib`. File tersebut berisi model yang telah dilatih dan daftar fitur yang digunakan selama proses training.

Layanan FastAPI pada `api/main.py` memuat model dan daftar fitur dari file tersebut ketika aplikasi dijalankan.

Pada proses checkout, Backend Matchamazu mengirimkan detail pesanan ke endpoint prediksi menggunakan alamat yang dikonfigurasi melalui variabel `ML_API_URL`.

Data yang dikirim meliputi:

- Nama produk.
- Tingkat atau grade pesanan.
- Jumlah produk.
- Tambahan pesanan.
- Waktu pesanan.
- Metode pembayaran.

FastAPI membentuk fitur berdasarkan data tersebut, kemudian menjalankan model untuk menghasilkan estimasi total transaksi.

Hasil prediksi dikembalikan ke Backend dalam bentuk nilai estimasi dengan mata uang IDR.

Apabila layanan Machine Learning tidak dapat diakses atau proses prediksi mengalami kegagalan, transaksi tetap berhasil disimpan. Backend akan memberikan informasi bahwa prediksi belum tersedia.

## 4. API Prediksi

Layanan prediksi dikembangkan menggunakan FastAPI dan tersedia pada file `api/main.py`. API memuat model Machine Learning yang telah disimpan menggunakan Joblib untuk menghasilkan estimasi total transaksi berdasarkan detail pesanan.

### 4.1 Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/` | Memeriksa layanan dan nama model yang dimuat. |
| GET | `/health` | Memeriksa status model dan jumlah fitur yang digunakan. |
| POST | `/predict` | Menghasilkan estimasi total transaksi berdasarkan detail pesanan. |

### 4.2 Input Prediksi

Endpoint `/predict` menerima informasi berikut:

- `items`: daftar detail produk dalam pesanan.
- `nama_produk`: nama produk.
- `tingkat`: tingkat atau grade produk.
- `jumlah`: kuantitas produk, harus lebih dari 0.
- `tambahan`: tambahan pesanan, dengan nilai default `Tidak Ada`.
- `waktu_pesanan`: tanggal dan waktu pesanan.
- `metode_pembayaran`: metode pembayaran Cash atau Qris.

Contoh request:

```json
{
  "items": [
    {
      "nama_produk": "Matcha Latte",
      "tingkat": "Premium Grade",
      "jumlah": 2,
      "tambahan": "Tidak Ada"
    }
  ],
  "waktu_pesanan": "2026-10-15T14:00:00",
  "metode_pembayaran": "Qris"
}
```

### 4.3 Proses Pembentukan Fitur

Data input diolah menjadi fitur yang sesuai dengan daftar fitur model, meliputi:

1. Jumlah baris pesanan.
2. Total kuantitas pesanan.
3. Jumlah produk unik.
4. Jumlah tingkat unik.
5. Jumlah baris dengan tambahan.
6. Frekuensi kategori produk.
7. Frekuensi kategori tingkat.
8. Frekuensi kategori tambahan.
9. Jam transaksi.
10. Hari dalam minggu.
11. Bulan transaksi.
12. Metode pembayaran.

Fitur kategori dibentuk menggunakan nama fitur yang telah tersedia dalam model. Apabila kategori atau metode pembayaran tidak dikenali, API memberikan respons HTTP 422.

### 4.4 Output Prediksi

Contoh bentuk response:

```json
{
  "status": "success",
  "prediksi_total_transaksi": 30000,
  "mata_uang": "IDR"
}
```

Nilai pada contoh response hanya ilustrasi format, bukan hasil prediksi aktual.

Hasil prediksi dibulatkan ke bilangan bulat dan dikembalikan dalam mata uang Rupiah (IDR).

## 5. Menjalankan Layanan Prediksi


Dari direktori utama repository, jalankan:

```bash
cd machine-learning

python3 -m venv .venv
source .venv/bin/activate

python3 -m pip install fastapi uvicorn pydantic pandas scikit-learn joblib

python3 -m uvicorn main:app --app-dir api --reload --host 127.0.0.1 --port 8002
```

Dokumentasi API tersedia di:

`http://127.0.0.1:8002/docs`

Atur `ML_API_URL` pada `backend/.env` menjadi:

`http://127.0.0.1:8002`


## 6. Struktur Folder

```text
machine-learning/
├── api/
│   └── main.py
├── dataset/
│   └── Dataset Matchamazu.xlsx
├── hasil/
│   ├── dataset_fitur_detail.xlsx
│   ├── model_terbaik_matchamazu.joblib
│   ├── pemilihan_model_terbaik.xlsx
│   ├── perbandingan_model_fitur_detail_valid.xlsx
│   └── ringkasan_hasil_eksperimen.md
├── notebooks/
│   └── ...
└── README.md
```

## 7. Tools dan Teknologi

- **Python:** bahasa pemrograman untuk pengembangan model.
- **Pandas:** pengolahan dan manipulasi data.
- **NumPy:** operasi komputasi numerik.
- **Scikit-learn:** pengembangan dan evaluasi algoritma Machine Learning.
- **Matplotlib:** visualisasi hasil eksperimen.
- **Joblib:** penyimpanan dan pemuatan model.
- **FastAPI:** pembuatan layanan API untuk model Machine Learning.
- **Uvicorn:** menjalankan aplikasi FastAPI.
- **Google Colab:** lingkungan eksperimen dan pengembangan.
- **Git dan GitHub:** pengelolaan kode dan dokumentasi proyek.

## 8. Keterbatasan dan Pengembangan Lanjutan

- Hasil prediksi merupakan estimasi, bukan pengganti nilai transaksi aktual.
- Performa model bergantung pada kualitas dan pola data yang digunakan saat training.
- Sumber dan ketersediaan setiap fitur pada saat pesanan baru dibuat perlu divalidasi agar tidak terjadi perbedaan antara fitur training dan fitur prediksi.
- Model perlu diuji secara berkala menggunakan data baru sebelum dijadikan dasar keputusan operasional.

## 9. Integrasi dengan Backend Matchamazu

Layanan Machine Learning diintegrasikan dengan Backend Matchamazu menggunakan REST API. Integrasi dilakukan pada proses pembuatan transaksi agar sistem dapat menghasilkan estimasi total transaksi berdasarkan detail pesanan.

### 9.1 Alur Integrasi

1. Pengguna melakukan checkout melalui aplikasi Frontend Matchamazu.
2. Frontend mengirimkan data pesanan ke Backend melalui endpoint `POST /api/orders`.
3. Backend memvalidasi detail pesanan dan menghitung total transaksi aktual.
4. Backend menyimpan transaksi dan detail pesanan ke database MySQL.
5. Setelah transaksi berhasil disimpan, Backend mengirimkan data pesanan ke layanan Machine Learning.
6. Layanan FastAPI menerima data melalui endpoint `POST /predict`.
7. Model Machine Learning membentuk fitur dan menghasilkan estimasi total transaksi.
8. Hasil prediksi dikembalikan ke Backend.
9. Backend menyertakan hasil prediksi dalam respons transaksi kepada Frontend.

### 9.2 Konfigurasi Integrasi

Backend menggunakan variabel lingkungan `ML_API_URL` untuk menentukan alamat layanan Machine Learning.

Contoh konfigurasi lokal:

```env
ML_API_URL=http://127.0.0.1:8002
```

Endpoint prediksi:

`POST /predict`

### 9.3 Penanganan Kegagalan Prediksi

Proses prediksi dilakukan setelah transaksi berhasil disimpan. Apabila layanan Machine Learning mengalami gangguan atau tidak memberikan respons yang berhasil, Backend tetap mengembalikan status keberhasilan transaksi.

Dalam kondisi tersebut, nilai prediksi tidak tersedia dan Backend memberikan pesan `Prediksi belum tersedia`.

Dengan mekanisme ini, kegagalan layanan Machine Learning tidak menghambat proses penyimpanan transaksi Matchamazu.
