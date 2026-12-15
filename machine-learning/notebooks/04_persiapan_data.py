
import pandas as pd
from sklearn.model_selection import train_test_split

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"
df = pd.read_excel(file_path, sheet_name="Transaksi_Bersih")

df["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
    df["Tanggal_Waktu_Transaksi"]
)

df = df[
    df["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

df["Total_Transaksi"] = pd.to_numeric(
    df["Total_Transaksi"],
    errors="coerce"
)

df = df.dropna(
    subset=["Tanggal_Waktu_Transaksi", "Total_Transaksi"]
)

df["hour"] = df["Tanggal_Waktu_Transaksi"].dt.hour
df["day"] = df["Tanggal_Waktu_Transaksi"].dt.day
df["month"] = df["Tanggal_Waktu_Transaksi"].dt.month
df["day_of_week"] = df["Tanggal_Waktu_Transaksi"].dt.dayofweek

df = pd.get_dummies(
    df,
    columns=["Metode_Pembayaran"],
    dtype=int
)

feature_columns = [
    "hour",
    "day",
    "month",
    "day_of_week",
]

payment_columns = [
    column for column in df.columns
    if column.startswith("Metode_Pembayaran_")
]

feature_columns.extend(payment_columns)

X = df[feature_columns]
y = df["Total_Transaksi"]

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

print("Jumlah transaksi selesai:", len(df))
print("Jumlah fitur:", len(feature_columns))

print("\nFitur yang digunakan:")
print(feature_columns)

print("\nJumlah data training:", len(X_train))
print("Jumlah data testing:", len(X_test))

print("\nPersiapan data selesai.")
