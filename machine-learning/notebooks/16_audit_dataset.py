import pandas as pd

file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

df["transaction_datetime"] = pd.to_datetime(
    df["transaction_datetime"],
    errors="coerce"
)

print("=" * 50)
print("AUDIT DATASET MATCHAMAZU")
print("=" * 50)

print("\n=== INFORMASI DATASET ===")
print("Jumlah baris:", len(df))
print("Jumlah kolom:", len(df.columns))
print("Kolom:", list(df.columns))

print("\n=== DATA KOSONG ===")
print(df.isnull().sum())

print("\n=== DUPLIKAT ===")
print("Duplikat seluruh baris:", df.duplicated().sum())

if "transaction_id" in df.columns:
    print(
        "Duplikat transaction_id:",
        df["transaction_id"].duplicated().sum()
    )

print("\n=== RENTANG TANGGAL TRANSAKSI ===")
print("Tanggal paling awal:", df["transaction_datetime"].min())
print("Tanggal paling akhir:", df["transaction_datetime"].max())

print("\n=== STATISTIK TOTAL AMOUNT ===")
print(df["total_amount"].describe())

print("\n=== TRANSAKSI BERNILAI NEGATIF ===")
negative_data = df[df["total_amount"] < 0]

print("Jumlah:", len(negative_data))
print(negative_data)

print("\n=== TRANSAKSI BERNILAI NOL ===")
zero_data = df[df["total_amount"] == 0]

print("Jumlah:", len(zero_data))

print("\n=== DISTRIBUSI ORDER STATUS ===")
print(df["order_status"].value_counts())

print("\n=== DISTRIBUSI PAYMENT METHOD ===")
print(df["payment_method"].value_counts())

print("\n=== AGREGASI TRANSAKSI HARIAN ===")
df["tanggal"] = df["transaction_datetime"].dt.date

daily_data = df.groupby("tanggal").agg(
    jumlah_transaksi=("transaction_id", "count"),
    total_pendapatan=("total_amount", "sum"),
    rata_rata_transaksi=("total_amount", "mean")
).reset_index()

print(daily_data.head(20))

print("\n=== STATISTIK PENDAPATAN HARIAN ===")
print(daily_data["total_pendapatan"].describe())

print("\n=== JUMLAH HARI DATASET ===")
print("Hari dengan transaksi:", len(daily_data))

print("\n=== DATA HARIAN ===")
print("Pendapatan harian tertinggi:")
print(daily_data.loc[
    daily_data["total_pendapatan"].idxmax()
])

print("\nPendapatan harian terendah:")
print(daily_data.loc[
    daily_data["total_pendapatan"].idxmin()
])

print("\n=== AGREGASI BULANAN ===")
df["bulan"] = df["transaction_datetime"].dt.to_period("M")

monthly_data = df.groupby("bulan").agg(
    jumlah_transaksi=("transaction_id", "count"),
    total_pendapatan=("total_amount", "sum"),
    rata_rata_transaksi=("total_amount", "mean")
)

print(monthly_data)

print("\n=== AUDIT DATASET SELESAI ===")