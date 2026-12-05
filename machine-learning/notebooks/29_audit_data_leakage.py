import pandas as pd
import numpy as np
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score


ROOT = Path(__file__).resolve().parents[2]

PATH_DATA = ROOT / "machine-learning" / "dataset" / "Dataset Matchamazu.xlsx"
PATH_FITUR = ROOT / "machine-learning" / "hasil" / "dataset_fitur_detail.xlsx"
PATH_OUTPUT = ROOT / "machine-learning" / "hasil" / "perbandingan_model_fitur_detail_valid.xlsx"

TARGET = "Total_Transaksi"
KOLOM_TANGGAL = "Tanggal_Waktu_Transaksi"


# Load data
df_transaksi = pd.read_excel(
    PATH_DATA,
    sheet_name="Transaksi_Bersih"
)

df_fitur = pd.read_excel(PATH_FITUR)

df_transaksi.columns = df_transaksi.columns.astype(str).str.strip()
df_fitur.columns = df_fitur.columns.astype(str).str.strip()

print("Jumlah transaksi:", len(df_transaksi))
print("Jumlah fitur detail:", len(df_fitur))


# Filter transaksi selesai
df_transaksi = df_transaksi[
    df_transaksi["Status_Pesanan"].astype(str).str.strip() == "Selesai"
].copy()

if KOLOM_TANGGAL not in df_transaksi.columns:
    print("Kolom transaksi:", df_transaksi.columns.tolist())
    raise KeyError(f"Kolom {KOLOM_TANGGAL} tidak ditemukan.")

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


# Hapus target dan metadata dari tabel fitur
kolom_hapus = [
    kolom for kolom in df_fitur.columns
    if kolom.lower() in {
        "total_transaksi",
        "total_transaksi_detail",
        "tanggal_waktu_transaksi",
        "tanggal transaksi",
        "tanggal",
        "metode_pembayaran",
        "status_pembayaran",
        "status_pesanan"
    }
    or "total_transaksi" in kolom.lower()
]

df_fitur = df_fitur.drop(columns=kolom_hapus, errors="ignore")
df_fitur = df_fitur.drop_duplicates(subset=["ID_Transaksi"])


# Gabungkan data transaksi dan fitur
kolom_transaksi = [
    "ID_Transaksi",
    KOLOM_TANGGAL,
    "Metode_Pembayaran",
    TARGET
]

df_transaksi = df_transaksi[kolom_transaksi].copy()

df = df_transaksi.merge(
    df_fitur,
    on="ID_Transaksi",
    how="inner",
    validate="one_to_one"
)

print("Jumlah data setelah merge:", len(df))


# Buat fitur waktu
df["Jam"] = df[KOLOM_TANGGAL].dt.hour
df["Hari_Dalam_Minggu"] = df[KOLOM_TANGGAL].dt.dayofweek
df["Bulan"] = df[KOLOM_TANGGAL].dt.month


# Siapkan target dan fitur
y = df[TARGET].copy()

X = df.drop(
    columns=["ID_Transaksi", KOLOM_TANGGAL, TARGET],
    errors="ignore"
)

kolom_leakage = [
    kolom for kolom in X.columns
    if "total_transaksi" in kolom.lower()
]

X = X.drop(columns=kolom_leakage, errors="ignore")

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

print("\nTarget masuk fitur:", TARGET in X.columns)
print("Fitur dengan nama target:", [
    kolom for kolom in X.columns
    if "total_transaksi" in kolom.lower()
])
print("Jumlah fitur model:", X.shape[1])

if any("total_transaksi" in kolom.lower() for kolom in X.columns):
    raise ValueError("Masih ada fitur yang berpotensi target leakage.")


# Bagi data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

print("Data training:", len(X_train))
print("Data testing:", len(X_test))


# Evaluasi model
models = {
    "Linear Regression Fitur Detail": LinearRegression(),
    "Gradient Boosting Fitur Detail": GradientBoostingRegressor(
        random_state=42
    ),
    "Random Forest Fitur Detail": RandomForestRegressor(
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

print("\n=== EVALUASI MODEL TANPA TARGET LEAKAGE ===")
print(df_hasil.to_string(index=False))


# Simpan hasil
PATH_OUTPUT.parent.mkdir(parents=True, exist_ok=True)
df_hasil.to_excel(PATH_OUTPUT, index=False)

print("\nHasil disimpan:", PATH_OUTPUT)
print("File 29 selesai.")