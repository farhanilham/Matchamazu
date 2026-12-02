import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_excel("machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx")

print("=== DISTRIBUSI TOTAL AMOUNT ===")
print(df["total_amount"].describe())

print("\n=== FREKUENSI NILAI TRANSAKSI ===")
print(df["total_amount"].value_counts().head(20))

plt.figure(figsize=(10, 6))
plt.hist(df["total_amount"], bins=30)
plt.title("Distribusi Total Amount")
plt.xlabel("Total Amount")
plt.ylabel("Frekuensi")
plt.grid()
plt.show()

print("\nAnalisis distribusi selesai.")