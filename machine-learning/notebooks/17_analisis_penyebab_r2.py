import pandas as pd

file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

print("=" * 50)
print("ANALISIS PENYEBAB R2 NEGATIF")
print("=" * 50)

print("\n=== ANALISIS TOTAL AMOUNT ===")
print(df["total_amount"].describe())

print("\n=== NILAI TRANSAKSI UNIK ===")
print("Jumlah nilai unik:", df["total_amount"].nunique())
print(df["total_amount"].value_counts().head(10))

print("\n=== ANALISIS PAYMENT METHOD ===")
print(df.groupby("payment_method")["total_amount"].agg(
    ["count", "mean", "median", "std"]
))

print("\n=== ANALISIS ORDER STATUS ===")
print(df.groupby("order_status")["total_amount"].agg(
    ["count", "mean", "median", "std"]
))

df["transaction_datetime"] = pd.to_datetime(
    df["transaction_datetime"]
)

df["bulan"] = df["transaction_datetime"].dt.to_period("M")

print("\n=== ANALISIS BULAN ===")
print(df.groupby("bulan")["total_amount"].agg(
    ["count", "mean", "median", "std"]
))

df["hari"] = df["transaction_datetime"].dt.day_name()

print("\n=== ANALISIS HARI ===")
print(df.groupby("hari")["total_amount"].agg(
    ["count", "mean", "median", "std"]
))

print("\nAnalisis selesai.")