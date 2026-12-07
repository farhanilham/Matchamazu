# Ringkasan Hasil Eksperimen Machine Learning
## Project Matchamazu

## 1. Pendahuluan

Tahap eksperimen Machine Learning dilakukan untuk mengembangkan dan mengevaluasi model prediksi nominal transaksi pada dataset Matchamazu. Proses eksperimen dilakukan dengan mencoba beberapa model dan pendekatan untuk mengetahui konfigurasi yang menghasilkan performa prediksi terbaik.

Model yang digunakan dalam eksperimen ini meliputi Linear Regression, Random Forest, dan Gradient Boosting. Evaluasi model dilakukan menggunakan metrik Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), dan R² Score.

## 2. Model yang Digunakan

Model yang diuji dalam penelitian ini adalah:

- Linear Regression
- Random Forest
- Gradient Boosting

Linear Regression digunakan sebagai model dasar untuk mengetahui hubungan antara fitur yang digunakan dengan nominal transaksi. Random Forest digunakan sebagai model berbasis ensemble yang menggabungkan beberapa decision tree. Gradient Boosting digunakan sebagai model alternatif untuk membandingkan performa pendekatan ensemble lainnya.

## 3. Eksperimen yang Dilakukan

Beberapa eksperimen yang dilakukan meliputi:

1. Baseline, sebagai pengujian awal model.
2. Perbaikan Model, untuk menguji perubahan konfigurasi model.
3. Fitur Tambahan, untuk menguji penggunaan fitur tambahan.
4. Order Status, untuk mengetahui pengaruh penggunaan status pesanan.
5. Outlier, untuk menguji pengaruh penanganan data pencilan.
6. Model Alternatif, untuk membandingkan model lain yaitu Gradient Boosting.

## 4. Hasil Perbandingan Eksperimen

| Eksperimen | Model | MAE | RMSE | R² Score |
|---|---|---:|---:|---:|
| Baseline | Linear Regression | 26463.462215 | 33298.578917 | -0.007727 |
| Baseline | Random Forest | 28287.613333 | 34815.165981 | -0.101612 |
| Perbaikan Model | Linear Regression | 26463.462215 | 33298.578917 | -0.007727 |
| Perbaikan Model | Random Forest | 27578.362060 | 34322.132482 | -0.070632 |
| Fitur Tambahan | Linear Regression | 26422.944951 | 33358.927650 | -0.011383 |
| Fitur Tambahan | Random Forest | 27579.608983 | 34313.281021 | -0.070080 |
| Order Status | Linear Regression | 26463.462215 | 33298.578917 | -0.007727 |
| Order Status | Random Forest | 28287.613333 | 34815.165981 | -0.101612 |
| Model Alternatif | Gradient Boosting | 28331.078233 | 35483.034219 | -0.144282 |
| Outlier | Linear Regression | 26034.773897 | 31426.072757 | -0.005300 |
| Outlier | Random Forest | 27041.643594 | 32362.992350 | -0.066137 |

## 5. Visualisasi Hasil Eksperimen

Visualisasi hasil eksperimen disimpan dalam folder `machine-learning/hasil`.

### 5.1 Perbandingan MAE

![Perbandingan MAE](perbandingan_mae.png)

### 5.2 Perbandingan RMSE

![Perbandingan RMSE](perbandingan_rmse.png)

### 5.3 Perbandingan R² Score

![Perbandingan R2 Score](perbandingan_r2.png)

## 6. Analisis Hasil

Berdasarkan hasil eksperimen yang telah dilakukan, Linear Regression menunjukkan performa yang relatif lebih baik dibandingkan Random Forest dan Gradient Boosting pada sebagian besar eksperimen.

Eksperimen penanganan outlier menghasilkan nilai MAE sebesar 26034.773897 dan RMSE sebesar 31426.072757 pada model Linear Regression. Hasil tersebut merupakan nilai MAE dan RMSE terendah dari seluruh eksperimen yang dilakukan.

Pada eksperimen Random Forest, penanganan outlier juga menghasilkan perbaikan dibandingkan baseline, dengan MAE sebesar 27041.643594 dan RMSE sebesar 32362.992350.

Sementara itu, Gradient Boosting menghasilkan MAE sebesar 28331.078233, RMSE sebesar 35483.034219, dan R² Score sebesar -0.144282. Berdasarkan hasil tersebut, Gradient Boosting belum menunjukkan performa yang lebih baik dibandingkan model lainnya.

Meskipun Linear Regression pada eksperimen outlier menghasilkan nilai MAE dan RMSE paling rendah, seluruh model masih menghasilkan nilai R² Score negatif. Hal tersebut menunjukkan bahwa kemampuan model dalam menjelaskan variasi nominal transaksi masih belum optimal.

## 7. Model dengan Hasil Terbaik

Berdasarkan perbandingan nilai MAE dan RMSE, model terbaik sementara adalah:

- Model: Linear Regression
- Eksperimen: Penanganan Outlier
- MAE: 26034.773897
- RMSE: 31426.072757
- R² Score: -0.005300

Model tersebut dipilih sebagai model dengan hasil evaluasi terbaik berdasarkan nilai MAE dan RMSE yang paling rendah dari eksperimen yang telah dilakukan.

Namun, nilai R² Score yang masih negatif menunjukkan bahwa model belum memiliki kemampuan prediksi yang baik. Oleh karena itu, model ini masih perlu dievaluasi lebih lanjut sebelum dinyatakan layak untuk digunakan dalam implementasi sistem.

## 8. Kesimpulan

Berdasarkan eksperimen Machine Learning yang telah dilakukan pada dataset Matchamazu, Linear Regression dengan pendekatan penanganan outlier menghasilkan performa terbaik berdasarkan nilai MAE dan RMSE.

Eksperimen menunjukkan bahwa penanganan outlier dapat membantu meningkatkan performa model dalam memprediksi nominal transaksi. Akan tetapi, nilai R² Score yang masih negatif menunjukkan bahwa model belum mampu memberikan prediksi yang optimal.

Dengan demikian, hasil eksperimen ini dapat dijadikan dasar untuk pengembangan model selanjutnya, termasuk evaluasi fitur yang lebih relevan, penambahan data, serta pengujian metode prediksi alternatif.

## 9. File Hasil Eksperimen

File hasil eksperimen yang telah dihasilkan:

- `perbandingan_mae.png`
- `perbandingan_rmse.png`
- `perbandingan_r2.png`
- `ringkasan_hasil_eksperimen.md`

Seluruh file disimpan pada folder `machine-learning/hasil`.