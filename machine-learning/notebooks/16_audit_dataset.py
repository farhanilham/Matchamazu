import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(
    file_path,
    sheet_name="Transaksi_Bersih"
)

df["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
    df["Tanggal_Waktu_Transaksi"],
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

print(
    "Duplikat ID transaksi:",
    df["ID_Transaksi"].duplicated().sum()
)

print("\n=== RENTANG TANGGAL TRANSAKSI ===")
print(
    "Tanggal paling awal:",
    df["Tanggal_Waktu_Transaksi"].min()
)
print(
    "Tanggal paling akhir:",
    df["Tanggal_Waktu_Transaksi"].max()
)

print("\n=== STATISTIK TOTAL TRANSAKSI ===")
print(df["Total_Transaksi"].describe())

print("\n=== TRANSAKSI BERNILAI NEGATIF ===")
negative_data = df[df["Total_Transaksi"] < 0]
print("Jumlah:", len(negative_data))
print(negative_data)

print("\n=== TRANSAKSI BERNILAI NOL ===")
zero_data = df[df["Total_Transaksi"] == 0]
print("Jumlah:", len(zero_data))

print("\n=== DISTRIBUSI STATUS PESANAN ===")
print(df["Status_Pesanan"].value_counts())

print("\n=== DISTRIBUSI STATUS PEMBAYARAN ===")
print(df["Status_Pembayaran"].value_counts())

print("\n=== DISTRIBUSI METODE PEMBAYARAN ===")
print(df["Metode_Pembayaran"].value_counts())

print("\n=== AGREGASI TRANSAKSI HARIAN ===")

df["Tanggal"] = (
    df["Tanggal_Waktu_Transaksi"].dt.date
)

daily_data = df.groupby("Tanggal").agg(
    jumlah_transaksi=("ID_Transaksi", "count"),
    total_transaksi=("Total_Transaksi", "sum"),
    rata_rata_transaksi=("Total_Transaksi", "mean")
).reset_index()

print(daily_data.head(20))

print("\n=== STATISTIK TRANSAKSI HARIAN ===")
print(daily_data["total_transaksi"].describe())

print("\n=== JUMLAH HARI DENGAN TRANSAKSI ===")
print(len(daily_data))

print("\n=== TRANSAKSI HARIAN TERTINGGI ===")
print(
    daily_data.loc[
        daily_data["total_transaksi"].idxmax()
    ]
)

print("\n=== TRANSAKSI HARIAN TERENDAH ===")
print(
    daily_data.loc[
        daily_data["total_transaksi"].idxmin()
    ]
)

print("\n=== AGREGASI BULANAN ===")

df["Bulan"] = (
    df["Tanggal_Waktu_Transaksi"].dt.to_period("M")
)

monthly_data = df.groupby("Bulan").agg(
    jumlah_transaksi=("ID_Transaksi", "count"),
    total_transaksi=("Total_Transaksi", "sum"),
    rata_rata_transaksi=("Total_Transaksi", "mean")
)

print(monthly_data)

print("\n=== AUDIT DATASET SELESAI ===")