import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(
    file_path,
    sheet_name="Transaksi_Bersih"
)

# Filter transaksi yang sudah selesai
df = df[
    df["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

data_negatif = df[df["Total_Transaksi"] < 0]

print("=" * 50)
print("PEMERIKSAAN TRANSAKSI NEGATIF")
print("=" * 50)

print("\n=== TRANSAKSI NEGATIF ===")

if data_negatif.empty:
    print("Tidak ditemukan transaksi negatif.")
else:
    print(data_negatif.to_string(index=False))

print("\n=== JUMLAH TRANSAKSI NEGATIF ===")
print(len(data_negatif))

print("\nPemeriksaan transaksi negatif selesai.")