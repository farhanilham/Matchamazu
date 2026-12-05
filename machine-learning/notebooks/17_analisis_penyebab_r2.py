
import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(
    file_path,
    sheet_name="Transaksi_Bersih"
)

df["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
    df["Tanggal_Waktu_Transaksi"],
    errors="coerce"
)

# Samakan data dengan proses training model
df = df[
    df["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

print("=" * 50)
print("ANALISIS PENYEBAB R2 RENDAH")
print("=" * 50)

print("\n=== INFORMASI DATA ===")
print("Jumlah transaksi selesai:", len(df))

print("\n=== ANALISIS TOTAL TRANSAKSI ===")
print(df["Total_Transaksi"].describe())

print("\n=== NILAI TRANSAKSI UNIK ===")
print("Jumlah nilai unik:", df["Total_Transaksi"].nunique())
print(df["Total_Transaksi"].value_counts().head(10))

print("\n=== ANALISIS METODE PEMBAYARAN ===")
print(
    df.groupby("Metode_Pembayaran")["Total_Transaksi"].agg(
        ["count", "mean", "median", "std"]
    )
)

print("\n=== ANALISIS STATUS PEMBAYARAN ===")
print(
    df.groupby("Status_Pembayaran")["Total_Transaksi"].agg(
        ["count", "mean", "median", "std"]
    )
)

df["Bulan"] = df["Tanggal_Waktu_Transaksi"].dt.to_period("M")

print("\n=== ANALISIS BULAN ===")
print(
    df.groupby("Bulan")["Total_Transaksi"].agg(
        ["count", "mean", "median", "std"]
    )
)

df["Hari"] = df["Tanggal_Waktu_Transaksi"].dt.day_name()

print("\n=== ANALISIS HARI ===")
print(
    df.groupby("Hari")["Total_Transaksi"].agg(
        ["count", "mean", "median", "std"]
    )
)

print("\nAnalisis penyebab R2 rendah selesai.")
