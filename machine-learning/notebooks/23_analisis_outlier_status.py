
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

batas_atas = Q3 + 1.5 * IQR

outlier = df[
    df["Total_Transaksi"] > batas_atas
]

print("=== OUTLIER BERDASARKAN STATUS ===")
print(outlier.groupby("Status_Pesanan").size())

print("\n=== DETAIL OUTLIER ===")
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

print("\n=== RINGKASAN STATUS OUTLIER ===")
print(
    outlier.groupby("Status_Pesanan")["Total_Transaksi"].agg(
        ["count", "mean", "min", "max"]
    )
)

print("\nAnalisis outlier berdasarkan status selesai.")
