import pandas as pd

file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

df["transaction_datetime"] = pd.to_datetime(df["transaction_datetime"])

df["jam"] = df["transaction_datetime"].dt.hour
df["hari"] = df["transaction_datetime"].dt.dayofweek
df["tanggal"] = df["transaction_datetime"].dt.day
df["bulan"] = df["transaction_datetime"].dt.month

df_encoded = pd.get_dummies(
    df[["payment_method", "order_status"]],
    drop_first=False
)

fitur_numerik = df[["jam", "hari", "tanggal", "bulan"]]

data_korelasi = pd.concat(
    [fitur_numerik, df_encoded, df["total_amount"]],
    axis=1
)

korelasi = data_korelasi.corr(numeric_only=True)["total_amount"]
korelasi = korelasi.drop("total_amount").sort_values(
    key=lambda x: x.abs(),
    ascending=False
)

print("=" * 50)
print("ANALISIS KORELASI FITUR TERHADAP TOTAL AMOUNT")
print("=" * 50)

print("\n=== KORELASI ===")
print(korelasi)

print("\n=== FITUR DENGAN KORELASI TERBESAR ===")
print(korelasi.head(5))

print("\nAnalisis korelasi selesai.")