import pandas as pd

df = pd.read_excel("machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx")

print("=== TRANSAKSI NEGATIF ===")
print(df[df["total_amount"] < 0])

print("\n=== TRANSAKSI NOL ===")
print(df[df["total_amount"] == 0])

print("\n=== TRANSAKSI DI ATAS 100000 ===")
print(df[df["total_amount"] > 100000])

print("\n=== JUMLAH TRANSAKSI NEGATIF ===")
print((df["total_amount"] < 0).sum())

print("\n=== JUMLAH TRANSAKSI NOL ===")
print((df["total_amount"] == 0).sum())

print("\n=== JUMLAH TRANSAKSI DI ATAS 100000 ===")
print((df["total_amount"] > 100000).sum())