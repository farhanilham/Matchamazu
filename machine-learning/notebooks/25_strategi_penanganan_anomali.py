
import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(
    file_path,
    sheet_name="Transaksi_Bersih"
)

Q1 = df["Total_Transaksi"].quantile(0.25)
Q3 = df["Total_Transaksi"].quantile(0.75)
IQR = Q3 - Q1

batas_bawah = Q1 - (1.5 * IQR)
batas_atas = Q3 + (1.5 * IQR)

data_analisis = df.copy()

data_analisis["is_negative"] = (
    data_analisis["Total_Transaksi"] < 0
)

data_analisis["is_outlier"] = (
    (data_analisis["Total_Transaksi"] < batas_bawah) |
    (data_analisis["Total_Transaksi"] > batas_atas)
)

data_analisis["is_cancelled"] = (
    data_analisis["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "dibatalkan"
)

print("=== RINGKASAN PENANDA ANOMALI ===")
print("Total data:", len(data_analisis))
print("Transaksi negatif:", data_analisis["is_negative"].sum())
print("Transaksi outlier:", data_analisis["is_outlier"].sum())
print("Transaksi dibatalkan:", data_analisis["is_cancelled"].sum())

print("\n=== DATA YANG MEMILIKI ANOMALI ===")

data_anomali = data_analisis[
    data_analisis["is_negative"] |
    data_analisis["is_outlier"] |
    data_analisis["is_cancelled"]
]

print(
    data_anomali[
        [
            "ID_Transaksi",
            "Status_Pesanan",
            "Metode_Pembayaran",
            "Total_Transaksi",
            "is_negative",
            "is_outlier",
            "is_cancelled"
        ]
    ].to_string(index=False)
)

print("\n=== STRATEGI PENANGANAN SEMENTARA ===")
print("1. Transaksi negatif: perlu investigasi.")
print("2. Outlier: dipertahankan sementara.")
print("3. Transaksi dibatalkan: tidak digunakan untuk model transaksi selesai.")
print("4. Dataset asli tidak diubah.")

print("\nAnalisis strategi anomali selesai.")
