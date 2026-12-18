
# Machine Learning - Matchamazu

Folder ini digunakan untuk mengembangkan model Machine Learning yang membantu menganalisis dan memprediksi kondisi penjualan Matchamazu berdasarkan data historis.

## Tugas Suci

1. Memahami dataset yang telah diproses oleh tim Data Science.
2. Menentukan tujuan dan target prediksi.
3. Menentukan algoritma Machine Learning yang sesuai.
4. Mengembangkan minimal dua model untuk dibandingkan.
5. Melakukan training dan testing model.
6. Mengevaluasi performa model menggunakan metrik yang sesuai.
7. Memilih model terbaik berdasarkan hasil evaluasi.
8. Menyiapkan model agar dapat diintegrasikan ke aplikasi.

## Kandidat Algoritma

- Linear Regression
- Random Forest Regressor
- Gradient Boosting 

## Tools

- Python
- Pandas
- NumPy
- Scikit-learn
- Matplotlib

## Output

Model Machine Learning yang telah dilatih dan dievaluasi, beserta hasil prediksi dan dokumentasi evaluasinya.

## Penanggung Jawab

Suci / Next Gen AI

# Machine Learning – Matchamazu

**Capstone Project – Website Pengelolaan Pesanan UMKM Matchamazu**

## 1. Deskripsi Proyek

Machine Learning merupakan salah satu bagian pengembangan sistem Capstone Matchamazu yang bertujuan membantu proses pengelolaan pesanan melalui penerapan model prediksi total nilai transaksi.

Model dikembangkan untuk memperkirakan total transaksi berdasarkan informasi detail pesanan yang dimasukkan ke dalam sistem. Pengembangan dilakukan menggunakan data transaksi UMKM Matchamazu dengan menerapkan beberapa algoritma regresi untuk memperoleh model yang memiliki performa terbaik.

Proses pengerjaan meliputi pemeriksaan dataset, pembersihan data, eksplorasi data, penentuan target, pengembangan fitur, perbandingan algoritma, evaluasi model, validasi, hingga integrasi menggunakan FastAPI agar model dapat digunakan oleh Backend Matchamazu.

## 2. Tujuan Pengembangan Machine Learning

Pengembangan Machine Learning pada proyek ini memiliki beberapa tujuan:

1. Mengolah data transaksi Matchamazu agar dapat digunakan dalam proses pemodelan.
2. Menganalisis karakteristik dan hubungan antarvariabel pada data transaksi.
3. Mengembangkan fitur berdasarkan detail pesanan sebagai input model.
4. Membandingkan beberapa algoritma regresi untuk memperoleh model prediksi terbaik.
5. Mengevaluasi performa model menggunakan metrik evaluasi regresi.
6. Mengintegrasikan model Machine Learning dengan sistem Backend melalui FastAPI.

## 3. Dataset

Dataset yang digunakan merupakan data transaksi UMKM Matchamazu yang diperoleh dari proyek pengelolaan pesanan.

Data transaksi digunakan sebagai dasar dalam proses analisis dan pengembangan model. Dataset yang digunakan mencakup informasi transaksi dan detail pesanan yang diperlukan untuk membangun fitur prediksi.

Target prediksi yang digunakan adalah:

`Total_Transaksi`

Target tersebut merepresentasikan total nilai transaksi yang ingin diperkirakan berdasarkan informasi pesanan.

### 3.1 Sumber dan Persiapan Dataset

Dataset melalui proses pemeriksaan sebelum digunakan dalam pemodelan. Pemeriksaan dilakukan untuk memahami struktur data, memastikan kelengkapan informasi, dan menentukan data yang relevan untuk analisis.

Beberapa proses yang dilakukan meliputi:

- Pemeriksaan struktur dataset dan tipe data.
- Pemeriksaan data kosong dan duplikasi.
- Pemeriksaan status transaksi.
- Pemeriksaan nilai transaksi.
- Identifikasi transaksi negatif.
- Pemeriksaan distribusi nilai target.
- Pemeriksaan outlier dan anomali data.

## 4. Data Inspection dan Exploration

Tahap Data Inspection dan Exploration dilakukan untuk memahami karakteristik dataset serta mengetahui kondisi data sebelum memasuki proses pemodelan.

Analisis yang dilakukan meliputi:

### 4.1 Pemeriksaan Dataset

Memeriksa struktur dataset, jumlah data, nama kolom, tipe data, kelengkapan informasi, dan karakteristik setiap variabel.

### 4.2 Analisis Distribusi Target

Menganalisis distribusi nilai `Total_Transaksi` untuk mengetahui pola persebaran nilai transaksi dan memahami karakteristik target prediksi.

### 4.3 Analisis Korelasi

Menganalisis hubungan antarvariabel untuk mengetahui keterkaitan fitur dengan target prediksi serta membantu menentukan variabel yang relevan.

### 4.4 Analisis Transaksi dan Anomali

Melakukan pemeriksaan terhadap nilai transaksi negatif, transaksi yang tidak valid, serta kemungkinan adanya nilai yang menyimpang dari pola data.

## 5. Data Preparation dan Data Cleaning

Tahap Data Preparation dilakukan untuk memastikan data yang digunakan memiliki kualitas yang sesuai untuk proses pemodelan.

Proses yang dilakukan meliputi:

1. Pemeriksaan kelengkapan dan validitas data.
2. Pemeriksaan transaksi dengan nilai negatif.
3. Identifikasi outlier menggunakan metode Interquartile Range (IQR).
4. Analisis penyebab munculnya outlier.
5. Pemeriksaan validitas outlier berdasarkan karakteristik transaksi.
6. Penentuan strategi penanganan anomali.
7. Persiapan variabel yang digunakan dalam pemodelan.

Penanganan outlier dilakukan dengan mempertimbangkan karakteristik transaksi agar nilai yang masih valid tidak langsung dihapus hanya karena memiliki nominal yang berbeda dari sebagian besar data.

## 6. Feature Engineering

Feature Engineering merupakan proses pembentukan fitur baru berdasarkan informasi detail pesanan agar data dapat digunakan oleh algoritma Machine Learning.

Pada tahap ini, informasi detail pesanan diolah menjadi sejumlah variabel yang merepresentasikan karakteristik transaksi.

Fitur yang dikembangkan mencakup:

- Jumlah item dalam pesanan.
- Total kuantitas pesanan.
- Jumlah produk unik.
- Jenis produk yang dipesan.
- Informasi add-on sesuai ketersediaan data.

Pengembangan fitur bertujuan agar model dapat mempelajari hubungan antara karakteristik pesanan dengan total nilai transaksi.

Setelah fitur terbentuk, dilakukan pemeriksaan kembali untuk memastikan fitur yang digunakan sesuai dengan kebutuhan prediksi dan tidak mengandung kebocoran informasi target.

## 7. Pengembangan dan Perbandingan Model

Pengembangan model dilakukan menggunakan algoritma regresi karena target yang diprediksi berupa nilai numerik, yaitu total nilai transaksi.

Tiga algoritma yang dibandingkan adalah:

### 7.1 Linear Regression

Linear Regression digunakan untuk memodelkan hubungan antara variabel input dan target melalui pendekatan hubungan linear. Model ini digunakan sebagai salah satu metode pembanding dalam memprediksi total nilai transaksi.

### 7.2 Random Forest Regressor

Random Forest Regressor merupakan algoritma ensemble yang menggabungkan beberapa decision tree untuk menghasilkan prediksi. Algoritma ini digunakan untuk mempelajari pola hubungan yang lebih kompleks pada data transaksi.

### 7.3 Gradient Boosting Regressor

Gradient Boosting Regressor merupakan algoritma ensemble yang membangun model secara bertahap dengan memperbaiki kesalahan prediksi dari model sebelumnya.

### 7.4 Perbandingan Model

Ketiga algoritma dibandingkan untuk mengetahui model yang memberikan hasil prediksi paling baik.

Perbandingan dilakukan menggunakan fitur yang telah dipersiapkan dan metrik evaluasi yang sama agar hasil pengujian dapat dianalisis secara objektif.

Selain pengujian awal, dilakukan pengembangan fitur detail dan pengujian ulang untuk mengetahui pengaruh fitur terhadap performa model.

## 8. Audit Data Leakage dan Validasi Model

Audit Data Leakage dilakukan untuk memeriksa kemungkinan adanya kebocoran informasi dari target ke dalam fitur input.

Pemeriksaan ini bertujuan memastikan bahwa model tidak menggunakan informasi yang seharusnya tidak tersedia ketika prediksi dilakukan.

Setelah audit, dilakukan validasi fitur untuk memastikan variabel yang digunakan sesuai dengan informasi yang tersedia pada saat pesanan akan diprediksi.

Selanjutnya, model diuji menggunakan data pesanan baru untuk melihat apakah model dapat menghasilkan estimasi total transaksi berdasarkan informasi detail pesanan.

## 9. Evaluasi Model

Evaluasi dilakukan untuk mengukur dan membandingkan kemampuan setiap algoritma dalam memprediksi total nilai transaksi.

Metrik evaluasi yang digunakan meliputi:

 Metrik | Keterangan |
|---|---|
| MAE | Mengukur rata-rata selisih absolut antara nilai aktual dan prediksi. |
| MSE | Mengukur rata-rata kuadrat kesalahan prediksi. |
| RMSE | Mengukur besarnya kesalahan prediksi dalam satuan target. |
| R² | Mengukur kemampuan model dalam menjelaskan variasi target. |

### 9.1 Hasil Evaluasi

Berdasarkan hasil eksperimen yang telah dilaporkan, Linear Regression pernah memperoleh hasil sebagai berikut pada salah satu tahap pengujian setelah pengembangan fitur:

| Metrik | Hasil |
|---|---:|
| R² | 0,9822 |
| MAE | Rp2.703,30 |
| RMSE | Rp4.191,35 |
| MSE | Perlu dicocokkan dengan hasil eksperimen final |

Nilai tersebut merupakan catatan hasil eksperimen sebelumnya dan perlu dicocokkan kembali dengan hasil akhir setelah audit data leakage dan validasi fitur.

### 9.2 Pemilihan Model

Linear Regression menjadi kandidat model terbaik berdasarkan hasil eksperimen yang telah dilakukan.

Pemilihan model mempertimbangkan hasil pengukuran kesalahan prediksi melalui MAE, MSE, dan RMSE, serta kemampuan model dalam menjelaskan variasi target melalui R².

Model final ditetapkan berdasarkan hasil evaluasi dan validasi akhir, bukan hanya berdasarkan satu nilai metrik.

## 10. Pengujian Prediksi Pesanan Baru

Setelah proses pemodelan dan pemilihan model, dilakukan pengujian menggunakan data pesanan baru.

Pengujian bertujuan mengetahui apakah model dapat menerima fitur pesanan dan menghasilkan estimasi total transaksi.

Tahap ini juga digunakan untuk memeriksa kesesuaian fitur input dengan fitur yang digunakan selama pelatihan model.

## 11. Penyimpanan Model

Model yang telah dipilih disiapkan untuk digunakan dalam layanan API. Penyimpanan model dilakukan menggunakan Joblib agar model yang telah dilatih dapat dimuat kembali tanpa harus mengulang seluruh proses pelatihan.

File model dan hasil eksperimen disimpan dalam direktori hasil atau direktori terkait sesuai struktur repository.

## 12. Integrasi FastAPI

FastAPI digunakan sebagai layanan API untuk menghubungkan model Machine Learning dengan Backend Matchamazu.

Layanan ini berfungsi menerima data pesanan dari Backend, memproses informasi menggunakan model yang telah disimpan, kemudian mengembalikan hasil prediksi total transaksi.

Pengujian layanan API dilakukan melalui Swagger untuk memastikan endpoint dapat menerima permintaan dan memberikan respons sesuai format yang diharapkan.

## 13. Integrasi dengan Backend Matchamazu

Model Machine Learning yang dikembangkan telah berhasil diintegrasikan dengan Backend Matchamazu.

Melalui integrasi tersebut, Backend dapat mengirimkan informasi detail pesanan ke layanan FastAPI dan menerima hasil prediksi total transaksi.

Integrasi ini menjadi bagian dari penerapan model Machine Learning ke dalam sistem pengelolaan pesanan Matchamazu.


## 15. Teknologi dan Tools

Teknologi dan tools yang digunakan dalam pengembangan Machine Learning meliputi:

- Python– Bahasa pemrograman untuk pengolahan data dan pengembangan model.
- Pandas – Pengolahan dan manipulasi data.
- NumPy – Operasi numerik.
- Scikit-learn – Pengembangan dan evaluasi algoritma Machine Learning.
- Joblib– Penyimpanan dan pemuatan model.
- FastAPI – Pembuatan layanan API untuk model Machine Learning.
- Uvicorn – Menjalankan aplikasi FastAPI.
- Swagger UI – Pengujian endpoint API.
- Git dan GitHub – Pengelolaan kode dan dokumentasi proyek.
- Visual Studio Code – Lingkungan pengembangan.

## 16. Keterbatasan Model

Model Machine Learning dikembangkan berdasarkan karakteristik dataset transaksi Matchamazu yang tersedia. Oleh karena itu, performa model bergantung pada kualitas, kelengkapan, dan pola data yang digunakan selama proses pelatihan.

Hasil prediksi merupakan estimasi total transaksi dan tidak selalu sama dengan nilai transaksi aktual. Model juga masih memerlukan pengujian lebih lanjut apabila digunakan pada pesanan dengan karakteristik yang berbeda dari data pelatihan.

## 17. Kesimpulan

Pengembangan Machine Learning pada Capstone Matchamazu telah melalui proses pemeriksaan dan persiapan data, eksplorasi, pengembangan fitur, perbandingan algoritma, evaluasi, dan validasi model.

Model yang dipilih kemudian disiapkan melalui FastAPI dan berhasil diintegrasikan dengan Backend Matchamazu. Dengan demikian, layanan Machine Learning dapat digunakan sebagai bagian dari sistem pengelolaan pesanan untuk menghasilkan estimasi total nilai transaksi berdasarkan detail pesanan pelanggan.