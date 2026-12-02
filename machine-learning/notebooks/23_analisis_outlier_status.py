import pandas as pd

file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

Q1 = df["total_amount"].quantile(0.25)
Q3 = df["total_amount"].quantile(0.75)
IQR = Q3 - Q1

batas_atas = Q3 + 1.5 * IQR

outlier = df[df["total_amount"] > batas_atas]

print("=== OUTLIER BERDASARKAN STATUS ===")
print(outlier.groupby("order_status").size())

print("\n=== DETAIL OUTLIER ===")
print(outlier[["transaction_id", "order_status", "payment_method", "total_amount"]])

print("\n=== RINGKASAN STATUS OUTLIER ===")
print(outlier.groupby("order_status")["total_amount"].agg(["count", "mean", "min", "max"]))