import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(
    file_path,
    sheet_name="Transaksi_Bersih"
)

# Ambil transaksi yang sudah selesai
df = df[
    df["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

kolom_target = "Total_Transaksi"

Q1 = df[kolom_target].quantile(0.25)
Q3 = df[kolom_target].quantile(0.75)
IQR = Q3 - Q1

batas_bawah = Q1 - 1.5 * IQR
batas_atas = Q3 + 1.5 * IQR

outlier = df[
    (df[kolom_target] < batas_bawah) |
    (df[kolom_target] > batas_atas)
]

print("=" * 50)
print("HASIL PEMERIKSAAN OUTLIER")
print("=" * 50)

print(f"Jumlah transaksi selesai: {len(df)}")
print(f"Q1: {Q1}")
print(f"Q3: {Q3}")
print(f"IQR: {IQR}")
print(f"Batas bawah: {batas_bawah}")
print(f"Batas atas: {batas_atas}")

print("\n=== DATA OUTLIER ===")

if outlier.empty:
    print("Tidak ditemukan outlier.")
else:
    print(outlier.to_string(index=False))

print("\nJumlah outlier:", len(outlier))
print("\nPemeriksaan outlier selesai.")