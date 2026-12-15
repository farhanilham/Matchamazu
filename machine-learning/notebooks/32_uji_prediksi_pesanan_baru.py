
from pathlib import Path
from datetime import datetime
import joblib
import pandas as pd

ROOT = Path(__file__).resolve().parents[2]
MODEL_PATH = ROOT / "machine-learning" / "hasil" / "model_terbaik_matchamazu.joblib"

bundle = joblib.load(MODEL_PATH)

model = bundle["model"]
fitur_model = list(bundle["fitur"])

# Contoh pesanan baru
pesanan = [
    {
        "Nama_Produk": "Matcha Latte",
        "Tingkat": "Premium Grade",
        "Jumlah": 2,
        "Tambahan": "Extra Matcha 5K"
    },
    {
        "Nama_Produk": "Strawberry Matcha Latte",
        "Tingkat": "Ceremonial Grade",
        "Jumlah": 1,
        "Tambahan": "Tidak Ada"
    }
]

waktu_pesanan = datetime(2026, 12, 5, 15, 30)
metode_pembayaran = "Qris"

detail = pd.DataFrame(pesanan)

detail["Tambahan"] = detail["Tambahan"].fillna("Tidak Ada")
detail["Nama_Produk"] = detail["Nama_Produk"].fillna("Tidak Diketahui")
detail["Tingkat"] = detail["Tingkat"].fillna("Tidak Diketahui")

# Buat semua fitur dengan nilai awal 0
input_model = pd.DataFrame(
    [[0] * len(fitur_model)],
    columns=fitur_model
)

# Fitur dasar
input_model["Jumlah_Baris"] = len(detail)
input_model["Total_Jumlah"] = detail["Jumlah"].sum()
input_model["Jumlah_Produk_Unik"] = detail["Nama_Produk"].nunique()
input_model["Jumlah_Tingkat_Unik"] = detail["Tingkat"].nunique()

input_model["Jumlah_Baris_Dengan_Tambahan"] = (
    detail["Tambahan"].astype(str).str.strip().str.casefold()
    != "tidak ada"
).sum()

# Fitur kategori: jumlah baris per kategori
for _, baris in detail.iterrows():
    nama_produk = f"Produk_{baris['Nama_Produk']}"
    nama_tingkat = f"Tingkat_{baris['Tingkat']}"
    nama_tambahan = f"Tambahan_{baris['Tambahan']}"

    for nama_fitur in [nama_produk, nama_tingkat, nama_tambahan]:
        if nama_fitur not in fitur_model:
            raise ValueError(
                f"Kategori tidak ditemukan dalam fitur model: {nama_fitur}"
            )

        input_model.loc[0, nama_fitur] += 1

# Fitur waktu
input_model["Jam"] = waktu_pesanan.hour
input_model["Hari_Dalam_Minggu"] = waktu_pesanan.weekday()
input_model["Bulan"] = waktu_pesanan.month

# Fitur metode pembayaran
nama_metode = f"Metode_Pembayaran_{metode_pembayaran}"

if nama_metode not in fitur_model:
    raise ValueError(
        f"Metode pembayaran tidak ditemukan: {nama_metode}"
    )

input_model.loc[0, nama_metode] = 1

# Pastikan urutan fitur sama dengan saat training
input_model = input_model[fitur_model]

prediksi = model.predict(input_model)[0]

print("=== UJI PREDIKSI PESANAN BARU ===")
print("\nDetail pesanan:")
print(detail.to_string(index=False))

print("\nJumlah fitur input:", input_model.shape[1])
print("Jumlah fitur model:", model.n_features_in_)

print("\nPrediksi total transaksi:")
print(f"Rp {prediksi:,.0f}".replace(",", "."))
