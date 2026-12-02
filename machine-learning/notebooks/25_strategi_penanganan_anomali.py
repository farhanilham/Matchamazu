import pandas as pd

# Membaca dataset asli
file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

# Menghitung batas outlier menggunakan IQR
Q1 = df["total_amount"].quantile(0.25)
Q3 = df["total_amount"].quantile(0.75)
IQR = Q3 - Q1

batas_bawah = Q1 - (1.5 * IQR)
batas_atas = Q3 + (1.5 * IQR)

# Membuat salinan data untuk analisis
data_analisis = df.copy()

# Memberikan tanda transaksi negatif
data_analisis["is_negative"] = (
    data_analisis["total_amount"] < 0
)

# Memberikan tanda outlier
data_analisis["is_outlier"] = (
    (data_analisis["total_amount"] < batas_bawah) |
    (data_analisis["total_amount"] > batas_atas)
)

# Memberikan tanda transaksi dibatalkan
data_analisis["is_cancelled"] = (
    data_analisis["order_status"] == "Dibatalkan"
)

# ==========================================
# RINGKASAN ANOMALI
# ==========================================

print("=== RINGKASAN PENANDA ANOMALI ===")

print("Total data:", len(data_analisis))
print("Transaksi negatif:",
      data_analisis["is_negative"].sum())
print("Transaksi outlier:",
      data_analisis["is_outlier"].sum())
print("Transaksi dibatalkan:",
      data_analisis["is_cancelled"].sum())

print("\n=== DATA YANG MEMILIKI ANOMALI ===")

data_anomali = data_analisis[
    data_analisis["is_negative"] |
    data_analisis["is_outlier"] |
    data_analisis["is_cancelled"]
]

print(data_anomali.to_string(index=False))

print("\n=== STRATEGI PENANGANAN SEMENTARA ===")
print("1. Transaksi negatif: perlu investigasi.")
print("2. Outlier: dipertahankan sementara.")
print("3. Transaksi dibatalkan: dievaluasi untuk target model.")
print("4. Dataset asli tidak diubah.")
print("\nAnalisis strategi anomali selesai.")