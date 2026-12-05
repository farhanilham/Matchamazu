
import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(
    file_path,
    sheet_name="Transaksi_Bersih"
)

df = df[
    df["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

df["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
    df["Tanggal_Waktu_Transaksi"],
    errors="coerce"
)

df["jam"] = df["Tanggal_Waktu_Transaksi"].dt.hour
df["hari"] = df["Tanggal_Waktu_Transaksi"].dt.dayofweek
df["tanggal"] = df["Tanggal_Waktu_Transaksi"].dt.day
df["bulan"] = df["Tanggal_Waktu_Transaksi"].dt.month

df_encoded = pd.get_dummies(
    df[["Metode_Pembayaran", "Status_Pembayaran"]],
    dtype=int
)

fitur_numerik = df[[
    "jam",
    "hari",
    "tanggal",
    "bulan"
]]

data_korelasi = pd.concat(
    [
        fitur_numerik,
        df_encoded,
        df["Total_Transaksi"]
    ],
    axis=1
)

korelasi = data_korelasi.corr(
    numeric_only=True
)["Total_Transaksi"]

korelasi = korelasi.drop(
    "Total_Transaksi"
).sort_values(
    key=lambda x: x.abs(),
    ascending=False
)

print("=" * 50)
print("ANALISIS KORELASI FITUR TERHADAP TOTAL TRANSAKSI")
print("=" * 50)

print("\nJumlah transaksi selesai:", len(df))

print("\n=== KORELASI ===")
print(korelasi)

print("\n=== FITUR DENGAN KORELASI TERBESAR ===")
print(korelasi.head(5))

print("\nAnalisis korelasi selesai.")
