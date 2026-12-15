
import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(
    file_path,
    sheet_name="Detail_Pesanan_Bersih"
)

print("=== UKURAN DATA DETAIL ===")
print("Jumlah baris:", len(df))
print("Jumlah kolom:", len(df.columns))

print("\n=== NAMA KOLOM ASLI ===")
for kolom in df.columns:
    print(repr(kolom))

print("\n=== 5 DATA PERTAMA ===")
print(df.head().to_string(index=False))

print("\n=== INFORMASI DATA ===")
print(df.info())

print("\nPemeriksaan detail pesanan selesai.")
