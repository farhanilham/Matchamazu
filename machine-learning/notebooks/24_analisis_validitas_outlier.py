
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

Q1 = df["Total_Transaksi"].quantile(0.25)
Q3 = df["Total_Transaksi"].quantile(0.75)

IQR = Q3 - Q1

batas_bawah = Q1 - (1.5 * IQR)
batas_atas = Q3 + (1.5 * IQR)

outlier = df[
    (df["Total_Transaksi"] < batas_bawah) |
    (df["Total_Transaksi"] > batas_atas)
]

print("=== ANALISIS VALIDITAS OUTLIER ===")
print("Jumlah outlier:", len(outlier))
print("Batas bawah:", batas_bawah)
print("Batas atas:", batas_atas)

print("\n=== DATA OUTLIER ===")
print(
    outlier[
        [
            "ID_Transaksi",
            "Status_Pesanan",
            "Metode_Pembayaran",
            "Total_Transaksi"
        ]
    ].to_string(index=False)
)

print("\n=== OUTLIER BERDASARKAN STATUS ===")
print(
    outlier.groupby("Status_Pesanan")["Total_Transaksi"].agg(
        ["count", "mean", "min", "max"]
    )
)

print("\n=== OUTLIER BERDASARKAN METODE PEMBAYARAN ===")
print(
    outlier.groupby("Metode_Pembayaran")["Total_Transaksi"].agg(
        ["count", "mean", "min", "max"]
    )
)

data_normal = df[
    (df["Total_Transaksi"] >= batas_bawah) &
    (df["Total_Transaksi"] <= batas_atas)
]

print("\n=== PERBANDINGAN DENGAN DATA NORMAL ===")
print("Jumlah data normal:", len(data_normal))
print(
    "Rata-rata transaksi normal:",
    data_normal["Total_Transaksi"].mean()
)
print(
    "Rata-rata transaksi outlier:",
    outlier["Total_Transaksi"].mean()
)

print("\nAnalisis validitas outlier selesai.")
