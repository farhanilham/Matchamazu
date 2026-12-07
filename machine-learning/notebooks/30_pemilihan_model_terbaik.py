
import pandas as pd
import numpy as np
import joblib
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score


ROOT = Path(__file__).resolve().parents[2]

PATH_DATA = ROOT / "machine-learning" / "dataset" / "Dataset Matchamazu.xlsx"
PATH_FITUR = ROOT / "machine-learning" / "hasil" / "dataset_fitur_detail.xlsx"

PATH_HASIL = ROOT / "machine-learning" / "hasil" / "pemilihan_model_terbaik.xlsx"
PATH_MODEL = ROOT / "machine-learning" / "hasil" / "model_terbaik_matchamazu.joblib"

TARGET = "Total_Transaksi"
KOLOM_TANGGAL = "Tanggal_Waktu_Transaksi"


df_transaksi = pd.read_excel(
    PATH_DATA,
    sheet_name="Transaksi_Bersih"
)

df_fitur = pd.read_excel(PATH_FITUR)

df_transaksi.columns = df_transaksi.columns.astype(str).str.strip()
df_fitur.columns = df_fitur.columns.astype(str).str.strip()

df_transaksi = df_transaksi[
    df_transaksi["Status_Pesanan"].astype(str).str.strip() == "Selesai"
].copy()

df_transaksi[KOLOM_TANGGAL] = pd.to_datetime(
    df_transaksi[KOLOM_TANGGAL],
    errors="coerce"
)

df_transaksi[TARGET] = pd.to_numeric(
    df_transaksi[TARGET],
    errors="coerce"
)

df_transaksi = df_transaksi.dropna(
    subset=["ID_Transaksi", KOLOM_TANGGAL, TARGET]
)


kolom_hapus_fitur = [
    kolom for kolom in df_fitur.columns
    if "total_transaksi" in kolom.lower()
    or kolom.lower() in {
        "tanggal_waktu_transaksi",
        "tanggal transaksi",
        "tanggal",
        "metode_pembayaran",
        "status_pembayaran",
        "status_pesanan"
    }
]

df_fitur = df_fitur.drop(
    columns=kolom_hapus_fitur,
    errors="ignore"
)

df_fitur = df_fitur.drop_duplicates(
    subset=["ID_Transaksi"]
)


df_transaksi = df_transaksi[
    [
        "ID_Transaksi",
        KOLOM_TANGGAL,
        "Metode_Pembayaran",
        TARGET
    ]
]

df = df_transaksi.merge(
    df_fitur,
    on="ID_Transaksi",
    how="inner",
    validate="one_to_one"
)

df["Jam"] = df[KOLOM_TANGGAL].dt.hour
df["Hari_Dalam_Minggu"] = df[KOLOM_TANGGAL].dt.dayofweek
df["Bulan"] = df[KOLOM_TANGGAL].dt.month

y = df[TARGET].copy()

X = df.drop(
    columns=[
        "ID_Transaksi",
        KOLOM_TANGGAL,
        TARGET
    ],
    errors="ignore"
)

X = X.drop(
    columns=[
        kolom for kolom in X.columns
        if "total_transaksi" in kolom.lower()
    ],
    errors="ignore"
)

kolom_kategori = X.select_dtypes(
    include=["object", "category", "bool"]
).columns.tolist()

X = pd.get_dummies(
    X,
    columns=kolom_kategori,
    dtype=int
)

X = X.apply(pd.to_numeric, errors="coerce")
X = X.replace([np.inf, -np.inf], np.nan).fillna(0)

if X.shape[1] == 0:
    raise ValueError("Fitur model kosong.")

if any("total_transaksi" in kolom.lower() for kolom in X.columns):
    raise ValueError("Masih ditemukan fitur target leakage.")


X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)


models = {
    "Linear Regression": LinearRegression(),

    "Gradient Boosting": GradientBoostingRegressor(
        random_state=42
    ),

    "Random Forest": RandomForestRegressor(
        n_estimators=200,
        max_depth=10,
        random_state=42
    )
}


hasil = []

for nama, model in models.items():
    model.fit(X_train, y_train)

    prediksi = model.predict(X_test)

    hasil.append({
        "Model": nama,
        "MAE": mean_absolute_error(y_test, prediksi),
        "RMSE": np.sqrt(mean_squared_error(y_test, prediksi)),
        "R2": r2_score(y_test, prediksi)
    })


df_hasil = pd.DataFrame(hasil)

df_hasil = df_hasil.sort_values(
    by=["MAE", "RMSE", "R2"],
    ascending=[True, True, False]
).reset_index(drop=True)

print("\n=== PERBANDINGAN MODEL ===")
print(df_hasil.to_string(index=False))


model_terbaik_nama = df_hasil.loc[0, "Model"]
model_terbaik = models[model_terbaik_nama]

print("\nModel terbaik:", model_terbaik_nama)
print("MAE:", df_hasil.loc[0, "MAE"])
print("RMSE:", df_hasil.loc[0, "RMSE"])
print("R2:", df_hasil.loc[0, "R2"])


# Latih ulang model terbaik menggunakan seluruh data
model_terbaik.fit(X, y)

paket_model = {
    "model": model_terbaik,
    "nama_model": model_terbaik_nama,
    "fitur": X.columns.tolist(),
    "target": TARGET
}

PATH_HASIL.parent.mkdir(
    parents=True,
    exist_ok=True
)

df_hasil.to_excel(
    PATH_HASIL,
    index=False
)

joblib.dump(
    paket_model,
    PATH_MODEL
)

print("\nHasil perbandingan disimpan:")
print(PATH_HASIL)

print("\nModel terbaik disimpan:")
print(PATH_MODEL)

print("\nFile 30 selesai.")
