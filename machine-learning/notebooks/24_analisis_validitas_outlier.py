import pandas as pd

# Membaca dataset
file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

# Menghitung batas outlier menggunakan metode IQR
Q1 = df["total_amount"].quantile(0.25)
Q3 = df["total_amount"].quantile(0.75)

IQR = Q3 - Q1

batas_bawah = Q1 - (1.5 * IQR)
batas_atas = Q3 + (1.5 * IQR)

# Mengambil data outlier
outlier = df[
    (df["total_amount"] < batas_bawah) |
    (df["total_amount"] > batas_atas)
]

print("=== ANALISIS VALIDITAS OUTLIER ===")
print("Jumlah outlier:", len(outlier))

print("\n=== DATA OUTLIER ===")
print(outlier.to_string())

print("\n=== OUTLIER BERDASARKAN STATUS ===")
print(outlier.groupby("order_status")["total_amount"].agg(
    ["count", "mean", "min", "max"]
))

print("\n=== OUTLIER BERDASARKAN METODE PEMBAYARAN ===")
print(outlier.groupby("payment_method")["total_amount"].agg(
    ["count", "mean", "min", "max"]
))

print("\n=== PERBANDINGAN DENGAN DATA NORMAL ===")

data_normal = df[
    (df["total_amount"] >= batas_bawah) &
    (df["total_amount"] <= batas_atas)
]

print("Jumlah data normal:", len(data_normal))
print("Rata-rata transaksi normal:", data_normal["total_amount"].mean())
print("Rata-rata transaksi outlier:", outlier["total_amount"].mean())

print("\nAnalisis validitas outlier selesai.")