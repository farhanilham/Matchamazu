
import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

feature_path = "machine-learning/hasil/dataset_fitur_detail.xlsx"
transaction_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

fitur = pd.read_excel(feature_path)

transaksi = pd.read_excel(
    transaction_path,
    sheet_name="Transaksi_Bersih"
)

transaksi = transaksi[
    transaksi["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

# Hilangkan target dari fitur agar tidak terjadi data leakage
fitur = fitur.drop(
    columns=["Total_Transaksi"],
    errors="ignore"
)

df = fitur.merge(
    transaksi[["ID_Transaksi", "Total_Transaksi"]],
    on="ID_Transaksi",
    how="inner"
)

target = "Total_Transaksi"

print("=== PEMERIKSAAN DATA ===")
print("Jumlah transaksi:", len(df))
print("Jumlah fitur awal:", len(fitur.columns))

if target in fitur.columns:
    print("PERINGATAN: target masih ada dalam fitur.")
else:
    print("Target tidak digunakan sebagai fitur.")

# Membuat fitur waktu
df["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
    df["Tanggal_Waktu_Transaksi"],
    errors="coerce"
)

df["Jam"] = df["Tanggal_Waktu_Transaksi"].dt.hour
df["Hari"] = df["Tanggal_Waktu_Transaksi"].dt.day
df["Bulan"] = df["Tanggal_Waktu_Transaksi"].dt.month
df["Hari_Dalam_Minggu"] = (
    df["Tanggal_Waktu_Transaksi"].dt.dayofweek
)

df = df.drop(
    columns=[
        "ID_Transaksi",
        "Tanggal_Waktu_Transaksi",
        "Status_Pesanan",
        target
    ],
    errors="ignore"
)

y = transaksi.loc[
    transaksi["ID_Transaksi"].isin(fitur["ID_Transaksi"]),
    "Total_Transaksi"
].reset_index(drop=True)

# Menyamakan urutan target dengan hasil merge
df_full = fitur.merge(
    transaksi[["ID_Transaksi", "Total_Transaksi"]],
    on="ID_Transaksi",
    how="inner"
)

df_full["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
    df_full["Tanggal_Waktu_Transaksi"],
    errors="coerce"
)

df_full["Jam"] = df_full["Tanggal_Waktu_Transaksi"].dt.hour
df_full["Hari"] = df_full["Tanggal_Waktu_Transaksi"].dt.day
df_full["Bulan"] = df_full["Tanggal_Waktu_Transaksi"].dt.month
df_full["Hari_Dalam_Minggu"] = (
    df_full["Tanggal_Waktu_Transaksi"].dt.dayofweek
)

y = df_full[target]

X = df_full.drop(
    columns=[
        "ID_Transaksi",
        "Total_Transaksi",
        "Tanggal_Waktu_Transaksi",
        "Status_Pesanan"
    ],
    errors="ignore"
)

# Mengubah kolom kategori menjadi numerik
X = pd.get_dummies(X, drop_first=False)

X = X.replace([np.inf, -np.inf], np.nan)
X = X.fillna(0)

print("\n=== AUDIT FITUR ===")
print("Jumlah fitur model:", X.shape[1])
print("Target masuk fitur:", target in X.columns)

if target in X.columns:
    raise ValueError("Data leakage ditemukan: target masuk ke fitur!")

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

model_list = {
    "Linear Regression Fitur Detail": LinearRegression(),
    "Random Forest Fitur Detail": RandomForestRegressor(
        n_estimators=100,
        random_state=42
    ),
    "Gradient Boosting Fitur Detail": GradientBoostingRegressor(
        random_state=42
    )
}

hasil = []

print("\n=== EVALUASI MODEL TANPA DATA LEAKAGE ===")

for nama, model in model_list.items():
    model.fit(X_train, y_train)

    prediksi = model.predict(X_test)

    mae = mean_absolute_error(y_test, prediksi)
    rmse = np.sqrt(mean_squared_error(y_test, prediksi))
    r2 = r2_score(y_test, prediksi)

    hasil.append({
        "Model": nama,
        "MAE": mae,
        "RMSE": rmse,
        "R2": r2
    })

hasil_df = pd.DataFrame(hasil).sort_values(
    by="R2",
    ascending=False
)

print(hasil_df.to_string(index=False))

output_path = (
    "machine-learning/hasil/"
    "perbandingan_model_fitur_detail_valid.xlsx"
)

hasil_df.to_excel(output_path, index=False)

print("\nHasil evaluasi disimpan:")
print(output_path)
print("\nEvaluasi model selesai.")
