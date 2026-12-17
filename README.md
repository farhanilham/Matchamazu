# Matchamazu
Website Pengelolaan Pesanan UMKM Matchamazu
# Machine Learning – Matchamazu

Website Pengelolaan Pesanan UMKM Matchamazu.

## 1. Deskripsi Proyek

Bagian Machine Learning pada proyek Capstone Matchamazu bertujuan mengembangkan model untuk memprediksi total nilai transaksi berdasarkan detail pesanan pelanggan.

Pengembangan dilakukan dengan memanfaatkan data transaksi Matchamazu melalui tahapan pengumpulan data, pemeriksaan dan pembersihan data, eksplorasi data, pengembangan fitur, pemodelan, evaluasi, hingga integrasi model menggunakan FastAPI.

Model yang dikembangkan diharapkan dapat memberikan estimasi total nilai transaksi berdasarkan informasi pesanan yang dimasukkan ke dalam sistem.

## 2. Dataset

Dataset yang digunakan merupakan data transaksi UMKM Matchamazu yang diperoleh dari proyek pengelolaan pesanan.

Data digunakan sebagai dasar untuk memahami karakteristik transaksi dan membangun model prediksi. Pada tahap pemeriksaan, dilakukan pemilihan data transaksi yang relevan, termasuk pemeriksaan status transaksi dan kelengkapan informasi.

Target prediksi yang digunakan adalah `Total_Transaksi`.

## 3. Data Inspection dan Exploration

Tahap ini dilakukan untuk memahami kondisi awal dataset sebelum digunakan dalam pemodelan.

Proses yang dilakukan meliputi:

- Pemeriksaan struktur dan karakteristik dataset.
- Pemeriksaan kelengkapan data.
- Analisis distribusi nilai transaksi.
- Analisis korelasi antarvariabel.
- Pemeriksaan transaksi dengan nilai negatif.
- Identifikasi dan pemeriksaan outlier.
- Analisis hubungan antara detail pesanan dan total transaksi.

Tahap ini digunakan untuk mengetahui kualitas data serta menentukan langkah persiapan data berikutnya.

## 4. Data Preparation

Pada tahap ini dilakukan pembersihan dan persiapan data agar dapat digunakan dalam proses Machine Learning.

Proses yang dilakukan meliputi pemeriksaan validitas data transaksi, penanganan anomali, pemeriksaan outlier menggunakan pendekatan IQR, serta penyiapan variabel yang dibutuhkan dalam pemodelan.

Selain itu, dilakukan pengolahan detail pesanan untuk menghasilkan fitur yang dapat merepresentasikan karakteristik suatu transaksi.

## 5. Feature Engineering

Feature Engineering dilakukan untuk membentuk variabel input berdasarkan informasi detail pesanan.

Fitur yang dikembangkan mencakup informasi seperti jumlah item, total kuantitas, jumlah produk unik, jenis produk, dan informasi add-on sesuai ketersediaan data.

Pengembangan fitur bertujuan agar model dapat mempelajari hubungan antara karakteristik pesanan dan total nilai transaksi.

## 6. Perbandingan Model

Model Machine Learning dikembangkan menggunakan pendekatan regresi. Algoritma yang dibandingkan meliputi:

1. Linear Regression
2. Random Forest Regressor
3. Gradient Boosting Regressor

Perbandingan dilakukan untuk mengetahui kemampuan masing-masing algoritma dalam memprediksi total nilai transaksi.

Setelah pengujian awal, dilakukan pengembangan fitur lebih lanjut dan perbandingan model menggunakan fitur detail untuk memperoleh hasil yang lebih baik.

## 7. Audit Data Leakage dan Validasi Model

Audit data leakage dilakukan untuk memeriksa kemungkinan adanya kebocoran informasi dari target prediksi ke dalam fitur input.

Tahap ini penting agar model tidak memperoleh hasil evaluasi yang terlihat baik akibat menggunakan informasi yang seharusnya tidak tersedia ketika prediksi dilakukan.

Selanjutnya dilakukan validasi terhadap fitur yang digunakan serta pengujian model menggunakan data pesanan baru untuk melihat kemampuan model menghasilkan prediksi.

## 8. Evaluasi dan Pemilihan Model

Evaluasi model dilakukan menggunakan metrik:

- Mean Absolute Error (MAE)
- Mean Squared Error (MSE)
- Root Mean Squared Error (RMSE)
- R-squared (R²)

Berdasarkan hasil eksperimen yang telah dilaporkan, Linear Regression memperoleh nilai R² sekitar 0,9822, MAE sekitar Rp2.703,30, dan RMSE sekitar Rp4.191,35 pada salah satu tahap pengujian setelah pengembangan fitur.

Linear Regression menjadi kandidat model terbaik berdasarkan hasil eksperimen tersebut. Pemilihan akhir tetap mengacu pada hasil evaluasi final setelah proses validasi dan audit data leakage.

## 9. Integrasi FastAPI

Model Machine Learning yang telah disiapkan kemudian diintegrasikan menggunakan FastAPI agar dapat digunakan oleh sistem Backend Matchamazu.

FastAPI berfungsi sebagai layanan API yang menerima informasi detail pesanan, menjalankan proses prediksi menggunakan model yang telah disimpan, dan mengembalikan hasil prediksi total transaksi.

Pengujian API dilakukan melalui Swagger untuk memastikan endpoint dapat menerima permintaan dan memberikan respons prediksi.

## 10. Integrasi dengan Backend Matchamazu

Layanan Machine Learning yang dibuat menggunakan FastAPI telah diintegrasikan dengan Backend Matchamazu.

Integrasi ini memungkinkan Backend mengirimkan data pesanan ke layanan Machine Learning dan menerima hasil prediksi total nilai transaksi untuk digunakan dalam sistem pengelolaan pesanan.

## 11. Struktur Direktori

```text
machine-learning/
│
├── notebooks/
│   ├── 01_inspect_dataset.py
│   ├── 02_analisis_dataset.py
│   ├── 03_penentuan_target.py
│   ├── 04_persiapan_data.py
│   ├── ...
│   ├── 28_perbandingan_model_fitur_detail.py
│   ├── 29_audit_data_leakage.py
│   ├── 30_pemilihan_model_terbaik.py
│   ├── 31_validasi_fitur_model.py
│   └── 32_uji_prediksi_pesanan_baru.py
│
├── api/
│   └── main.py
│
├── README.md
└── [file model dan konfigurasi lainnya]
```

*Catatan: Struktur di atas merupakan gambaran direktori. Sesuaikan nama folder dan file dengan kondisi repository sebenarnya.*

## 12. Keterbatasan Model

Model dikembangkan berdasarkan karakteristik dataset transaksi Matchamazu yang tersedia. Oleh karena itu, hasil prediksi dapat dipengaruhi oleh kualitas, kelengkapan, dan pola data yang digunakan selama pelatihan.

Hasil prediksi merupakan estimasi total nilai transaksi dan tidak selalu sama dengan nilai transaksi aktual. Kinerja model pada jenis pesanan atau kondisi transaksi yang berbeda dari data pelatihan masih perlu diuji lebih lanjut.