import pandas as pd
import matplotlib.pyplot as plt

# Membaca dataset
file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

# Memastikan kolom tanggal memiliki format datetime
df["transaction_datetime"] = pd.to_datetime(df["transaction_datetime"])

# Membuat fitur waktu
df["hour"] = df["transaction_datetime"].dt.hour
df["day"] = df["transaction_datetime"].dt.day
df["month"] = df["transaction_datetime"].dt.month
df["day_of_week"] = df["transaction_datetime"].dt.dayofweek

# ==========================================
# 1. MELIHAT DISTRIBUSI NOMINAL TRANSAKSI
# ==========================================

print("=== STATISTIK TOTAL TRANSAKSI ===")
print(df["total_amount"].describe())

print("\nJumlah transaksi dengan nominal negatif:")
print((df["total_amount"] < 0).sum())

print("\nJumlah transaksi dengan nominal nol:")
print((df["total_amount"] == 0).sum())

# ==========================================
# 2. NOMINAL BERDASARKAN METODE PEMBAYARAN
# ==========================================

print("\n=== NOMINAL BERDASARKAN METODE PEMBAYARAN ===")

payment_analysis = df.groupby("payment_method")["total_amount"].agg(
    ["count", "mean", "median", "min", "max"]
)

print(payment_analysis.round(2))

# ==========================================
# 3. NOMINAL BERDASARKAN HARI
# ==========================================

print("\n=== NOMINAL BERDASARKAN HARI ===")

day_analysis = df.groupby("day_of_week")["total_amount"].agg(
    ["count", "mean", "median"]
)

print(day_analysis.round(2))

# ==========================================
# 4. NOMINAL BERDASARKAN JAM
# ==========================================

print("\n=== NOMINAL BERDASARKAN JAM ===")

hour_analysis = df.groupby("hour")["total_amount"].agg(
    ["count", "mean", "median"]
)

print(hour_analysis.round(2))

# ==========================================
# 5. KORELASI FITUR NUMERIK DENGAN TARGET
# ==========================================

print("\n=== KORELASI FITUR WAKTU DENGAN TOTAL AMOUNT ===")

correlation = df[
    ["hour", "day", "month", "day_of_week", "total_amount"]
].corr()

print(correlation["total_amount"].sort_values(ascending=False))

# ==========================================
# 6. VISUALISASI DISTRIBUSI NOMINAL
# ==========================================

plt.figure(figsize=(8, 5))

plt.hist(df["total_amount"], bins=20)

plt.title("Distribusi Nominal Transaksi")
plt.xlabel("Total Amount")
plt.ylabel("Jumlah Transaksi")

plt.tight_layout()
plt.show()

# ==========================================
# 7. VISUALISASI NOMINAL BERDASARKAN METODE PEMBAYARAN
# ==========================================

payment_mean = df.groupby("payment_method")["total_amount"].mean()

plt.figure(figsize=(8, 5))

payment_mean.plot(kind="bar")

plt.title("Rata-rata Nominal Transaksi Berdasarkan Metode Pembayaran")
plt.xlabel("Metode Pembayaran")
plt.ylabel("Rata-rata Total Transaksi")

plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

print("\nAnalisis hasil model selesai.")