
import pandas as pd
import matplotlib.pyplot as plt

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"
df = pd.read_excel(file_path, sheet_name="Transaksi_Bersih")

df["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
    df["Tanggal_Waktu_Transaksi"]
)

print("\n=== DISTRIBUSI STATUS PESANAN ===")
print(df["Status_Pesanan"].value_counts())

print("\n=== DISTRIBUSI STATUS PEMBAYARAN ===")
print(df["Status_Pembayaran"].value_counts())

print("\n=== DISTRIBUSI METODE PEMBAYARAN ===")
print(df["Metode_Pembayaran"].value_counts())

print("\n=== STATISTIK TOTAL TRANSAKSI ===")
print(df["Total_Transaksi"].describe())

print("\n=== TOTAL NOMINAL BERDASARKAN STATUS PESANAN ===")
print(
    df.groupby("Status_Pesanan")["Total_Transaksi"]
    .agg(["count", "sum", "mean"])
)

print("\n=== TOTAL NOMINAL BERDASARKAN PEMBAYARAN ===")
print(
    df.groupby("Metode_Pembayaran")["Total_Transaksi"]
    .agg(["count", "sum", "mean"])
)

df["Bulan"] = df["Tanggal_Waktu_Transaksi"].dt.to_period("M")

monthly_transactions = df.groupby("Bulan").agg(
    jumlah_transaksi=("ID_Transaksi", "count"),
    total_omzet=("Total_Transaksi", "sum")
)

print("\n=== ANALISIS TRANSAKSI PER BULAN ===")
print(monthly_transactions)

monthly_transactions["total_omzet"].plot(
    kind="bar",
    figsize=(10, 5),
    title="Total Nominal Transaksi per Bulan"
)

plt.xlabel("Bulan")
plt.ylabel("Total Nominal Transaksi")
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

df["Status_Pesanan"].value_counts().plot(
    kind="bar",
    figsize=(8, 5),
    title="Distribusi Status Pesanan"
)

plt.xlabel("Status Pesanan")
plt.ylabel("Jumlah Transaksi")
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

print("\nAnalisis dataset selesai.")
