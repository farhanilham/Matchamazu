import pandas as pd

file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

target = "total_amount"

print("Target prediksi:", target)
print("Target merupakan nominal total transaksi.")

candidate_features = [
    "transaction_datetime",
    "payment_method",
]

print("\nKandidat fitur:")
for feature in candidate_features:
    print("-", feature)

excluded_columns = [
    "transaction_id",
]

print("\nKolom yang tidak digunakan:")
for column in excluded_columns:
    print("-", column)

status_feature = "order_status"
import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"
df = pd.read_excel(file_path, sheet_name="Transaksi_Bersih")

target = "Total_Transaksi"

print("Target prediksi:", target)
print("Target merupakan nominal total transaksi.")

candidate_features = [
    "Tanggal_Waktu_Transaksi",
    "Metode_Pembayaran",
]

print("\nKandidat fitur:")
for feature in candidate_features:
    print("-", feature)

excluded_columns = [
    "ID_Transaksi",
]

print("\nKolom yang tidak digunakan:")
for column in excluded_columns:
    print("-", column)

status_features = [
    "Status_Pesanan",
    "Status_Pembayaran",
]

print("\nEvaluasi status pesanan dan pembayaran:")
for feature in status_features:
    print("Kolom:", feature)

print("Status belum ditetapkan sebagai fitur.")
print("Penggunaan status akan dievaluasi berdasarkan")
print("ketersediaannya pada waktu prediksi.")

print("\nRancangan model:")
print("Target (Y):", target)
print("Kandidat fitur (X):", candidate_features)
print("Kolom yang dikecualikan:", excluded_columns)

print("\nJumlah data:", len(df))
print("Penentuan target dan fitur selesai.")


print("\nEvaluasi status pesanan:")
print("Kolom:", status_feature)
print("Status pesanan belum ditetapkan sebagai fitur.")
print("Penggunaan status akan dievaluasi berdasarkan")
print("ketersediaannya pada waktu prediksi.")

print("\nRancangan model:")
print("Target (Y):", target)
print("Kandidat fitur (X):", candidate_features)
print("Kolom yang dikecualikan:", excluded_columns)

print("\nJumlah data:", len(df))
print("Penentuan target dan fitur selesai.")