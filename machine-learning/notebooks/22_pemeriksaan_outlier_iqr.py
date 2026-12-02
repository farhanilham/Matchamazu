import pandas as pd

file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

Q1 = df["total_amount"].quantile(0.25)
Q3 = df["total_amount"].quantile(0.75)
IQR = Q3 - Q1

batas_bawah = Q1 - 1.5 * IQR
batas_atas = Q3 + 1.5 * IQR

outlier = df[
    (df["total_amount"] < batas_bawah) |
    (df["total_amount"] > batas_atas)
]

print("=== HASIL PEMERIKSAAN OUTLIER ===")
print(f"Q1: {Q1}")
print(f"Q3: {Q3}")
print(f"IQR: {IQR}")
print(f"Batas bawah: {batas_bawah}")
print(f"Batas atas: {batas_atas}")

print("\n=== DATA OUTLIER ===")
print(outlier.to_string())

print("\nJumlah outlier:", len(outlier))