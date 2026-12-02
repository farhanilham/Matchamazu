import pandas as pd

file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

data_negatif = df[df["total_amount"] < 0]

print("=== TRANSAKSI NEGATIF ===")
print(data_negatif.to_string())

print("\n=== JUMLAH TRANSAKSI NEGATIF ===")
print(len(data_negatif))