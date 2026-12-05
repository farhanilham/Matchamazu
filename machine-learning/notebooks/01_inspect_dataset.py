
import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(file_path, sheet_name="Transaksi_Bersih")

print("\n=== 5 DATA PERTAMA ===")
print(df.head())

print("\n=== UKURAN DATASET ===")
print(df.shape)

print("\n=== NAMA KOLOM ===")
print(df.columns.tolist())

print("\n=== TIPE DATA ===")
print(df.dtypes)

print("\n=== DATA KOSONG ===")
print(df.isnull().sum())

print("\n=== STATISTIK DATASET ===")
print(df.describe())
