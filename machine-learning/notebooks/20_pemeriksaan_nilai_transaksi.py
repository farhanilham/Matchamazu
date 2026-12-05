import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(
    file_path,
    sheet_name="Transaksi_Bersih"
)

# Gunakan transaksi yang selesai saja
df = df[
    df["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

print("=" * 50)
print("PEMERIKSAAN NILAI TRANSAKSI MATCHAMAZU")
print("=" * 50)

print("\n=== TRANSAKSI NEGATIF ===")
print(df[df["Total_Transaksi"] < 0])

print("\n=== TRANSAKSI NOL ===")
print(df[df["Total_Transaksi"] == 0])

print("\n=== TRANSAKSI DI ATAS 100000 ===")
print(df[df["Total_Transaksi"] > 100000])

print("\n=== JUMLAH TRANSAKSI NEGATIF ===")
print((df["Total_Transaksi"] < 0).sum())

print("\n=== JUMLAH TRANSAKSI NOL ===")
print((df["Total_Transaksi"] == 0).sum())

print("\n=== JUMLAH TRANSAKSI DI ATAS 100000 ===")
print((df["Total_Transaksi"] > 100000).sum())

print("\nPemeriksaan nilai transaksi selesai.")