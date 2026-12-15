import pandas as pd
import matplotlib.pyplot as plt

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"
df = pd.read_excel(file_path, sheet_name="Transaksi_Bersih")

df = df[
    df["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

df["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
    df["Tanggal_Waktu_Transaksi"]
)

df["hour"] = df["Tanggal_Waktu_Transaksi"].dt.hour
df["day"] = df["Tanggal_Waktu_Transaksi"].dt.day
df["month"] = df["Tanggal_Waktu_Transaksi"].dt.month
df["day_of_week"] = df["Tanggal_Waktu_Transaksi"].dt.dayofweek

print("=== STATISTIK TOTAL TRANSAKSI ===")
print(df["Total_Transaksi"].describe())

print("\nJumlah transaksi dengan nominal negatif:")
print((df["Total_Transaksi"] < 0).sum())

print("\nJumlah transaksi dengan nominal nol:")
print((df["Total_Transaksi"] == 0).sum())

print("\n=== NOMINAL BERDASARKAN METODE PEMBAYARAN ===")

payment_analysis = df.groupby("Metode_Pembayaran")["Total_Transaksi"].agg(
    ["count", "mean", "median", "min", "max"]
)

print(payment_analysis.round(2))

print("\n=== NOMINAL BERDASARKAN HARI ===")

day_analysis = df.groupby("day_of_week")["Total_Transaksi"].agg(
    ["count", "mean", "median"]
)

print(day_analysis.round(2))

print("\n=== NOMINAL BERDASARKAN JAM ===")

hour_analysis = df.groupby("hour")["Total_Transaksi"].agg(
    ["count", "mean", "median"]
)

print(hour_analysis.round(2))

print("\n=== KORELASI FITUR WAKTU DENGAN TOTAL TRANSAKSI ===")

correlation = df[
    ["hour", "day", "month", "day_of_week", "Total_Transaksi"]
].corr()

print(correlation["Total_Transaksi"].sort_values(ascending=False))

plt.figure(figsize=(8, 5))
plt.hist(df["Total_Transaksi"], bins=20)
plt.title("Distribusi Nominal Transaksi")
plt.xlabel("Total Transaksi")
plt.ylabel("Jumlah Transaksi")
plt.tight_layout()
plt.show()

payment_mean = df.groupby("Metode_Pembayaran")["Total_Transaksi"].mean()

plt.figure(figsize=(8, 5))
payment_mean.plot(kind="bar")
plt.title("Rata-rata Nominal Berdasarkan Metode Pembayaran")
plt.xlabel("Metode Pembayaran")
plt.ylabel("Rata-rata Total Transaksi")
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

print("\nAnalisis dataset selesai.")