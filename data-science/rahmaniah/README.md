# MATCHAMAZU – DATA WRANGLING

## 1. Deskripsi Proyek

Folder ini berisi proses Data Wrangling pada dataset penjualan MATCHAMAZU. Tahapan ini merupakan bagian dari divisi Data Science yang bertujuan mempersiapkan data transaksi dan detail pesanan agar memiliki struktur yang bersih, konsisten, dan siap digunakan untuk proses analisis data serta pengembangan Machine Learning.

Pengolahan data dilakukan menggunakan Python melalui Google Colab dengan memanfaatkan library Pandas dan NumPy.

Proses yang dilakukan meliputi pemuatan dataset, pemeriksaan struktur dan kualitas data, identifikasi missing values, pemeriksaan duplikasi, data cleaning, preprocessing, validasi, serta ekspor dataset hasil pengolahan.

## 2. Tujuan

Data Wrangling dilakukan untuk:

1. Memeriksa struktur dan kualitas dataset penjualan MATCHAMAZU.
2. Mengidentifikasi dan menangani missing values.
3. Mengidentifikasi serta menghapus data duplikat.
4. Memperbaiki ketidakkonsistenan format dan tipe data.
5. Melengkapi informasi transaksi dan detail pesanan menggunakan data referensi.
6. Menghasilkan dataset bersih yang dapat digunakan oleh tahap analisis data dan Machine Learning.

## 3. Penanggung Jawab

- Nama: Rahmaniah
- Divisi: Data Science
- Fokus Pekerjaan: Data Wrangling, Data Cleaning, dan Data Preprocessing.

## 4. Dataset

Dataset yang digunakan merupakan data dummy penjualan MATCHAMAZU dalam format Excel.

Dataset awal terdiri dari beberapa sheet:

| Sheet | Keterangan |
|---|---|
| Transaksi | Informasi transaksi, tanggal, metode pembayaran, status pembayaran, status pesanan, dan total transaksi. |
| Detail_Pesanan | Informasi produk, jumlah, harga satuan, tambahan produk, dan subtotal. |
| Referensi_Menu | Referensi tingkat produk dan harga resmi. |
| Referensi_Tambahan | Referensi jenis dan harga tambahan produk. |

Dataset merupakan data dummy yang digunakan untuk kebutuhan pengembangan dan pengujian proyek. Oleh karena itu, hasil pengolahan dan analisis memiliki keterbatasan dalam merepresentasikan kondisi transaksi aktual UMKM.

## 5. Tools dan Library

| Tools/Library | Fungsi |
|---|---|
| Python | Bahasa pemrograman untuk pengolahan data. |
| Google Colab | Lingkungan pengembangan notebook. |
| Pandas | Manipulasi, pembersihan, dan pengolahan dataset. |
| NumPy | Operasi numerik dan perhitungan data. |
| Excel (.xlsx) | Format penyimpanan dataset. |
| OpenPyXL | Mendukung pembacaan dan penulisan file Excel. |

## 6. Tahapan Data Wrangling

### 6.1. Import Library dan Pemuatan Dataset

Mengimpor library Pandas dan NumPy untuk mendukung proses pengolahan data.

Dataset Excel dimuat berdasarkan sheet transaksi, detail pesanan, referensi menu, dan referensi tambahan.

### 6.2. Pemeriksaan Struktur Data

Pemeriksaan awal dilakukan menggunakan fungsi `head()` dan `info()` untuk mengetahui isi dataset, jumlah baris, jumlah kolom, tipe data, serta kelengkapan informasi pada setiap kolom.

Hasil pemeriksaan awal:

- Data transaksi: 502 baris dan 6 kolom.
- Data detail pesanan: 894 baris dan 9 kolom.

### 6.3. Identifikasi Missing Values

Identifikasi data kosong dilakukan menggunakan fungsi `isnull().sum()`.

Hasil pemeriksaan menemukan:

- Data transaksi: missing values pada kolom `Metode_Pembayaran`.
- Data detail pesanan: missing values pada kolom `Tingkat`, `Jumlah`, `Harga_Satuan`, `Tambahan`, dan `Harga_Tambahan`.

### 6.4. Pemeriksaan Data Duplikat

Pemeriksaan duplikasi dilakukan menggunakan fungsi `duplicated().sum()` pada dataset transaksi dan detail pesanan.

Baris yang teridentifikasi sebagai duplikat kemudian ditangani menggunakan fungsi `drop_duplicates()`.

### 6.5. Cleaning Data Transaksi

Pembersihan data transaksi dilakukan dengan menangani nilai kosong dan duplikasi.

Proses yang dilakukan:

- Mengisi metode pembayaran kosong berdasarkan status pembayaran.
- Menggunakan nilai `Cash` untuk transaksi berstatus `Sudah Dibayar` yang metode pembayarannya kosong.
- Menggunakan nilai `Tidak Diketahui` untuk transaksi berstatus `Belum Dibayar` yang metode pembayarannya kosong.
- Menghapus baris data duplikat.

### 6.6. Preprocessing Data Transaksi

Preprocessing dilakukan untuk menyeragamkan format dan tipe data transaksi.

Proses yang dilakukan:

- Mengubah `Tanggal_Waktu_Transaksi` menjadi tipe datetime.
- Menyeragamkan penulisan `Metode_Pembayaran`.
- Menyeragamkan penulisan `Status_Pembayaran`.
- Menyeragamkan penulisan `Status_Pesanan`.

Penyeragaman kategori dilakukan menggunakan fungsi `strip()` dan `title()`.

### 6.7. Cleaning Data Detail Pesanan

Pembersihan data detail pesanan memanfaatkan sheet `Referensi_Menu` dan `Referensi_Tambahan` untuk melengkapi informasi yang kosong.

Proses yang dilakukan:

- Mengisi `Tingkat` berdasarkan nama produk dan harga satuan.
- Mengisi `Harga_Satuan` berdasarkan nama produk dan tingkat produk.
- Mengisi `Harga_Tambahan` berdasarkan referensi harga tambahan.
- Melengkapi informasi `Tambahan` berdasarkan harga tambahan menggunakan fungsi yang dibuat.
- Mengisi `Jumlah` berdasarkan perhitungan subtotal dan total harga satuan beserta harga tambahan.
- Menghapus data duplikat.

### 6.8. Preprocessing Data Detail Pesanan

Preprocessing dilakukan dengan menyeragamkan format penulisan pada kolom:

- `Nama_Produk`
- `Tingkat`
- `Tambahan`

Selain itu, kolom `Jumlah` diubah menjadi tipe data integer agar sesuai dengan karakteristik jumlah produk yang dipesan.

### 6.9. Validasi Data

Setelah proses cleaning dan preprocessing, dilakukan pemeriksaan ulang menggunakan `isnull().sum()` dan `duplicated().sum()`.

Hasil validasi:

**Data Transaksi**
- Missing values: 0 pada seluruh kolom.
- Data duplikat: 0.
- Jumlah akhir: 500 baris dan 6 kolom.

**Data Detail Pesanan**
- Missing values: 0 pada seluruh kolom.
- Data duplikat: 0.
- Jumlah akhir: 893 baris dan 9 kolom.

## 7. Hasil Data Wrangling

Perbandingan jumlah data sebelum dan sesudah proses pengolahan:

| Dataset | Data Awal | Data Akhir |
|---|---:|---:|
| Transaksi | 502 baris | 500 baris |
| Detail Pesanan | 894 baris | 893 baris |

Berdasarkan hasil validasi, dataset transaksi dan detail pesanan berhasil melalui proses cleaning dan preprocessing.

Kedua dataset hasil pengolahan tidak memiliki missing values maupun baris duplikat berdasarkan pemeriksaan pada notebook.

## 8. Output Data Wrangling

Hasil pengolahan disimpan dalam file Excel bernama `Dataset Matchamazu.xlsx`.

File tersebut memiliki dua sheet:

1. `Transaksi_Bersih`
2. `Detail_Pesanan_Bersih`

Dataset hasil Data Wrangling digunakan sebagai dasar untuk tahapan Exploratory Data Analysis (EDA) dan visualisasi data yang dikerjakan oleh anggota divisi Data Science berikutnya.

## 9. Struktur Folder

```text
data-science/
├── alya/
│   ├── 02_eda_visualization.ipynb
│   └── README.md
│
└── rahmaniah/
    ├── Matchamazu_Data Wrangling.ipynb
    └── README.md
```

## 10. Cara Menjalankan Notebook

1. Buka `Matchamazu_Data Wrangling.ipynb` menggunakan Google Colab.
2. Siapkan dataset Excel dummy yang digunakan dalam notebook.
3. Unggah dataset ke lingkungan Google Colab dengan nama `Data dummy matchamazu.xlsx` sesuai path yang digunakan pada notebook.
4. Jalankan seluruh cell notebook secara berurutan.
5. Periksa hasil cleaning, preprocessing, dan validasi.
6. Jalankan cell ekspor untuk menghasilkan file `Dataset Matchamazu.xlsx`.

## 11. Informasi Proyek

- Nama Proyek: MATCHAMAZU
- Program: Capstone Project – Asah 2026
- Divisi: Data Science
- Penanggung Jawab: Rahmaniah
- Fokus Pekerjaan: Data Wrangling, Data Cleaning, dan Data Preprocessing.
- Tools: Python, Google Colab, Pandas, NumPy, dan Excel.
- Repository: https://github.com/farhanilham/Matchamazu
