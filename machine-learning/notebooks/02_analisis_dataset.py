import pandas as pd
import matplotlib.pyplot as plt

# Membaca dataset
file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

# ==============================
# 1. ANALISIS STATUS PESANAN
# ==============================
print("\n=== DISTRIBUSI STATUS PESANAN ===")
print(df["order_status"].value_counts())

# ==============================
# 2. ANALISIS METODE PEMBAYARAN
# ==============================
print("\n=== DISTRIBUSI METODE PEMBAYARAN ===")
print(df["payment_method"].value_counts())

# ==============================
# 3. ANALISIS TOTAL TRANSAKSI
# ==============================
print("\n=== STATISTIK TOTAL TRANSAKSI ===")
print(df["total_amount"].describe())

# ==============================
# 4. ANALISIS TRANSAKSI BERDASARKAN STATUS
# ==============================
print("\n=== TOTAL NOMINAL BERDASARKAN STATUS ===")
print(
    df.groupby("order_status")["total_amount"]
    .agg(["count", "sum", "mean"])
)

# ==============================
# 5. ANALISIS TRANSAKSI BERDASARKAN PEMBAYARAN
# ==============================
print("\n=== TOTAL NOMINAL BERDASARKAN PEMBAYARAN ===")
print(
    df.groupby("payment_method")["total_amount"]
    .agg(["count", "sum", "mean"])
)

# ==============================
# 6. ANALISIS TRANSAKSI PER BULAN
# ==============================
df["month"] = df["transaction_datetime"].dt.to_period("M")

monthly_transactions = df.groupby("month").agg(
    jumlah_transaksi=("transaction_id", "count"),
    total_omzet=("total_amount", "sum")
)

print("\n=== ANALISIS TRANSAKSI PER BULAN ===")
print(monthly_transactions)

# ==============================
# 7. VISUALISASI TOTAL TRANSAKSI PER BULAN
# ==============================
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

# ==============================
# 8. VISUALISASI STATUS PESANAN
# ==============================
df["order_status"].value_counts().plot(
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