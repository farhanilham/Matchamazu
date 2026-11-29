import pandas as pd

# Membaca dataset Excel
file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"

df = pd.read_excel(file_path)

# Menampilkan 5 data pertama
print("\n=== 5 DATA PERTAMA ===")
print(df.head())

# Menampilkan jumlah baris dan kolom
print("\n=== UKURAN DATASET ===")
print(df.shape)

# Menampilkan nama kolom
print("\n=== NAMA KOLOM ===")
print(df.columns.tolist())

# Menampilkan tipe data
print("\n=== TIPE DATA ===")
print(df.dtypes)

# Mengecek data kosong
print("\n=== DATA KOSONG ===")
print(df.isnull().sum())

# Statistik deskriptif
print("\n=== STATISTIK DATASET ===")
print(df.describe())