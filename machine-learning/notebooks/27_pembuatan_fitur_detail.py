
import os
import pandas as pd

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

detail = pd.read_excel(
    file_path,
    sheet_name="Detail_Pesanan_Bersih"
)

transaksi = pd.read_excel(
    file_path,
    sheet_name="Transaksi_Bersih"
)

detail["Tambahan"] = detail["Tambahan"].fillna("Tidak Ada")
detail["Nama_Produk"] = detail["Nama_Produk"].fillna("Tidak Diketahui")
detail["Tingkat"] = detail["Tingkat"].fillna("Tidak Diketahui")

fitur_dasar = detail.groupby("ID_Transaksi").agg(
    Jumlah_Baris=("ID_Baris", "count"),
    Total_Jumlah=("Jumlah", "sum"),
    Jumlah_Produk_Unik=("Nama_Produk", "nunique"),
    Jumlah_Tingkat_Unik=("Tingkat", "nunique")
).reset_index()

detail["Ada_Tambahan"] = (
    detail["Tambahan"].astype(str).str.strip().str.casefold()
    != "tidak ada"
).astype(int)

fitur_tambahan = detail.groupby("ID_Transaksi").agg(
    Jumlah_Baris_Dengan_Tambahan=("Ada_Tambahan", "sum")
).reset_index()

fitur = fitur_dasar.merge(
    fitur_tambahan,
    on="ID_Transaksi",
    how="left"
)

produk_dummy = pd.get_dummies(
    detail["Nama_Produk"],
    prefix="Produk",
    dtype=int
)

tingkat_dummy = pd.get_dummies(
    detail["Tingkat"],
    prefix="Tingkat",
    dtype=int
)

tambahan_dummy = pd.get_dummies(
    detail["Tambahan"],
    prefix="Tambahan",
    dtype=int
)

dummy = pd.concat(
    [
        detail[["ID_Transaksi"]],
        produk_dummy,
        tingkat_dummy,
        tambahan_dummy
    ],
    axis=1
)

dummy_agregat = dummy.groupby("ID_Transaksi").sum().reset_index()

fitur = fitur.merge(
    dummy_agregat,
    on="ID_Transaksi",
    how="left"
)

transaksi_selesai = transaksi[
    transaksi["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

dataset_model = transaksi_selesai.merge(
    fitur,
    on="ID_Transaksi",
    how="left"
)

print("=== PEMBUATAN FITUR DETAIL ===")
print("Jumlah detail pesanan:", len(detail))
print("Jumlah transaksi selesai:", len(transaksi_selesai))
print("Ukuran dataset hasil:", dataset_model.shape)

print("\n=== FITUR HASIL AGREGASI ===")
print(fitur.head().to_string(index=False))

print("\n=== PEMERIKSAAN NILAI KOSONG ===")
print(dataset_model.isnull().sum().sum())

output_path = "machine-learning/hasil/dataset_fitur_detail.xlsx"
os.makedirs(os.path.dirname(output_path), exist_ok=True)

dataset_model.to_excel(output_path, index=False)

print("\nDataset fitur berhasil disimpan:")
print(output_path)
