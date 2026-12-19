# MATCHAMAZU – DATA ANALYSIS & BUSINESS INSIGHT

## 1. Deskripsi Proyek

Folder ini berisi proses Exploratory Data Analysis (EDA) dan visualisasi data penjualan MATCHAMAZU. Analisis dilakukan untuk memahami pola transaksi, perkembangan penjualan, karakteristik pembelian pelanggan, serta menghasilkan insight yang dapat membantu pemilik usaha dalam mengambil keputusan bisnis dan operasional.

Pengolahan dan analisis data dilakukan menggunakan Python melalui Google Colab dengan memanfaatkan Pandas, NumPy, Matplotlib, dan Seaborn.

Hasil analisis disajikan dalam bentuk visualisasi, temuan, serta rekomendasi bisnis berdasarkan data penjualan.

## 2. Tujuan Analisis

Analisis data ini bertujuan untuk:

1. Mengidentifikasi perkembangan omzet dan kuantitas produk yang terjual setiap bulan.
2. Mengetahui lima produk dengan jumlah penjualan tertinggi.
3. Menganalisis rata-rata nilai pembelian berdasarkan grade matcha dan tambahan produk.
4. Mengetahui perkembangan Average Order Value (AOV) dan preferensi metode pembayaran pelanggan.
5. Mengidentifikasi hari dan jam dengan aktivitas transaksi tertinggi.
6. Menghasilkan insight dan rekomendasi untuk mendukung strategi bisnis MATCHAMAZU.

## 3. Penanggung Jawab

- Nama: Alya
- Divisi: Data Science
- Fokus Pekerjaan: Exploratory Data Analysis (EDA), Data Visualization, dan Business Insight.

## 4. Dataset

Analisis menggunakan dataset hasil Data Wrangling yang telah melalui proses cleaning dan preprocessing.

File dataset:
`Dataset Matchamazu.xlsx`

Sheet yang digunakan:

| Nama Sheet | Keterangan |
|---|---|
| Transaksi_Bersih | Data transaksi yang telah dibersihkan |
| Detail_Pesanan_Bersih | Data detail produk dan pesanan yang telah dibersihkan |

Dataset terdiri dari informasi transaksi, tanggal dan waktu pembelian, metode pembayaran, status pesanan, nama produk, tingkat produk, jumlah pembelian, harga satuan, tambahan produk, dan subtotal.

Dataset yang digunakan merupakan data dummy penjualan MATCHAMAZU untuk kebutuhan pengembangan dan pengujian proyek.

## 5. Tools dan Library

| Tools/Library | Fungsi |
|---|---|
| Python | Bahasa pemrograman untuk analisis data |
| Google Colab | Lingkungan pengembangan notebook |
| Pandas | Pengolahan dan manipulasi dataset |
| NumPy | Operasi numerik |
| Matplotlib | Pembuatan visualisasi data |
| Seaborn | Visualisasi dan eksplorasi pola data |
| Excel | Penyimpanan dataset |

## 6. Tahapan Exploratory Data Analysis

### 6.1. Pemuatan Dataset

Dataset dimuat menggunakan Pandas dengan membaca sheet `Transaksi_Bersih` dan `Detail_Pesanan_Bersih` dari file Excel.

Kolom tanggal transaksi dikonversi menjadi tipe datetime. Selanjutnya dilakukan ekstraksi informasi waktu berupa bulan, hari, dan jam transaksi.

Data transaksi dan detail pesanan kemudian digabungkan berdasarkan kolom `ID_Transaksi` menggunakan metode inner join.

Hasil penggabungan menghasilkan 893 baris item penjualan yang digunakan dalam analisis.

### 6.2. Analisis Tren Omzet dan Kuantitas Bulanan (PB-1)

Analisis dilakukan untuk mengetahui perkembangan total omzet dan jumlah cup yang terjual setiap bulan.

Proses analisis:
- Mengelompokkan transaksi berdasarkan bulan.
- Menghitung total omzet menggunakan penjumlahan `Total_Transaksi`.
- Menghitung jumlah cup terjual berdasarkan kolom `Jumlah`.
- Menggabungkan hasil perhitungan omzet dan kuantitas penjualan.

Visualisasi menggunakan grafik kombinasi bar chart dan line chart untuk memperlihatkan hubungan antara pendapatan dan jumlah produk terjual.

### 6.3. Analisis Lima Produk Terlaris per Bulan (PB-2)

Analisis dilakukan untuk mengetahui lima produk dengan jumlah penjualan tertinggi.

Proses analisis:
- Mengelompokkan data berdasarkan nama produk.
- Menghitung total jumlah produk terjual.
- Mengambil lima produk dengan penjualan tertinggi.
- Mengelompokkan penjualan kelima produk berdasarkan bulan.

Visualisasi menggunakan stacked bar chart untuk menunjukkan komposisi penjualan masing-masing produk setiap bulan.

### 6.4. Analisis Rata-rata Belanja Berdasarkan Grade dan Additional (PB-3)

Analisis dilakukan untuk mengetahui perbedaan rata-rata subtotal berdasarkan tingkat matcha dan tambahan produk.

Analisis grade:
- Ceremonial Grade.
- Premium Grade.

Analisis tambahan:
- Extra Matcha 10K.
- Extra Matcha 5K.
- Oatside.
- Cold Wisk.

Perhitungan dilakukan menggunakan rata-rata kolom `Subtotal` berdasarkan masing-masing kategori.

Visualisasi menggunakan bar chart untuk membandingkan rata-rata nilai pembelian.

### 6.5. Analisis AOV dan Metode Pembayaran (PB-4)

Analisis ini dilakukan untuk memahami rata-rata nilai transaksi dan preferensi pembayaran pelanggan.

Proses analisis:
- Menghitung Average Order Value (AOV) berdasarkan rata-rata `Total_Transaksi` setiap bulan.
- Menghitung jumlah transaksi berdasarkan metode pembayaran.
- Membandingkan proporsi penggunaan QRIS dan Cash.

Visualisasi menggunakan line chart untuk perkembangan AOV dan pie chart untuk distribusi metode pembayaran.

### 6.6. Analisis Hari dan Jam Transaksi (PB-5)

Analisis dilakukan untuk mengidentifikasi waktu dengan aktivitas transaksi tertinggi.

Proses analisis:
- Menghitung jumlah transaksi berdasarkan hari.
- Menghitung jumlah transaksi berdasarkan jam.
- Mengurutkan hari berdasarkan urutan kalender.
- Mengidentifikasi jam dengan jumlah transaksi tertinggi.

Visualisasi menggunakan bar chart untuk jumlah transaksi per hari dan line chart untuk jumlah transaksi per jam.

## 7. Hasil Analisis dan Business Insight

Berdasarkan hasil eksplorasi data transaksi periode Agustus hingga Oktober 2026, diperoleh beberapa temuan berikut.

### 7.1. Tren Penjualan dan Nilai Belanja

Temuan:
- Omzet dan jumlah cup terjual mengalami peningkatan signifikan pada Oktober 2026 dibandingkan September 2026.
- Omzet Oktober mencapai lebih dari Rp10 juta dengan jumlah penjualan lebih dari 410 cup.
- AOV mengalami penurunan dari Agustus ke September dan relatif stagnan pada Oktober.

Insight:

Peningkatan omzet pada Oktober lebih banyak didorong oleh peningkatan volume pembelian, bukan peningkatan rata-rata nilai transaksi pelanggan.

Rekomendasi:

Pemilik usaha dapat mempertimbangkan strategi bundling untuk mendorong pelanggan membeli lebih banyak produk dalam satu transaksi.

### 7.2. Produk dan Nilai Pembelian

Temuan:
- Lima produk utama mendominasi penjualan.
- Komposisi penjualan produk antarbulan relatif stabil.
- Ceremonial Grade memiliki rata-rata subtotal Rp36.426,85.
- Premium Grade memiliki rata-rata subtotal Rp24.441,62.

Rata-rata subtotal berdasarkan tambahan produk:

| Tambahan | Rata-rata Subtotal |
|---|---:|
| Extra Matcha 10K | Rp37.129,63 |
| Extra Matcha 5K | Rp35.062,50 |
| Oatside | Rp33.403,51 |
| Cold Wisk | Rp33.025,00 |

Insight:

Pembelian dengan Ceremonial Grade memiliki rata-rata subtotal lebih tinggi dibandingkan Premium Grade. Transaksi dengan tambahan Extra Matcha 10K juga memiliki rata-rata subtotal tertinggi di antara kategori tambahan yang dianalisis.

Rekomendasi:

- Memperhatikan ketersediaan lima produk dengan penjualan tertinggi.
- Mempertimbangkan Ceremonial Grade sebagai pilihan menu premium.
- Menawarkan tambahan produk melalui strategi upselling kepada pelanggan.

### 7.3. Pola Operasional dan Preferensi Pembayaran

Temuan:
- Aktivitas transaksi tertinggi ditemukan pada hari Senin dan Selasa.
- Aktivitas transaksi meningkat pada rentang pukul 12.00–14.00.
- Puncak transaksi terjadi pada pukul 14.00.
- Sebanyak 63,4% transaksi menggunakan QRIS.
- Sebanyak 36,6% transaksi menggunakan Cash.

Insight:

Pola transaksi menunjukkan adanya periode aktivitas pelanggan yang lebih tinggi pada awal minggu dan sekitar jam makan siang. QRIS juga menjadi metode pembayaran yang paling banyak digunakan.

Rekomendasi:

- Memperhatikan kesiapan operasional pada hari Senin dan Selasa.
- Menyiapkan bahan dan kebutuhan operasional sebelum periode transaksi ramai.
- Memastikan fasilitas pembayaran QRIS dapat digunakan dengan baik.

## 8. Output Analisis

Hasil pekerjaan yang dihasilkan melalui notebook meliputi:

1. Visualisasi tren omzet dan jumlah cup terjual per bulan.
2. Visualisasi lima produk terlaris per bulan.
3. Visualisasi rata-rata subtotal berdasarkan grade dan tambahan produk.
4. Visualisasi perkembangan AOV dan distribusi metode pembayaran.
5. Visualisasi jumlah transaksi berdasarkan hari dan jam.
6. Temuan dan rekomendasi bisnis berdasarkan hasil analisis.

## 9. Struktur Folder

```text
data-science/
└── alya/
    ├── 02_eda_visualization.ipynb
    └── README.md
```

## 10. Cara Menjalankan Notebook

1. Buka file `02_eda_visualization.ipynb` menggunakan Google Colab.
2. Pastikan file `Dataset Matchamazu.xlsx` tersedia di Google Drive.
3. Letakkan dataset pada folder `MyDrive/Colab Notebooks/`.
4. Pastikan nama file dan nama sheet sesuai dengan yang digunakan pada notebook.
5. Jalankan seluruh cell secara berurutan.
6. Amati hasil perhitungan, visualisasi, dan insight yang dihasilkan.

## 11. Informasi Proyek

- Nama Proyek: MATCHAMAZU
- Program: Capstone Project – Asah 2026
- Divisi: Data Science
- Penanggung Jawab: Alya
- Fokus: Exploratory Data Analysis, Data Visualization, dan Business Insight.
- Repository: https://github.com/farhanilham/Matchamazu
