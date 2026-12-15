
from pathlib import Path
import joblib
import pandas as pd

ROOT = Path(__file__).resolve().parents[2]
MODEL_PATH = ROOT / "machine-learning" / "hasil" / "model_terbaik_matchamazu.joblib"
OUTPUT_PATH = ROOT / "machine-learning" / "hasil" / "validasi_daftar_fitur_model.xlsx"

bundle = joblib.load(MODEL_PATH)

model = bundle["model"]
fitur = list(bundle["fitur"])
target = bundle.get("target", "Total_Transaksi")

print("MODEL:", bundle.get("nama_model", "Tidak diketahui"))
print("TARGET:", target)
print("JUMLAH FITUR:", len(fitur))
print("JUMLAH FITUR MODEL:", getattr(model, "n_features_in_", "Tidak tersedia"))
print("\nDAFTAR FITUR MODEL:")

for i, nama in enumerate(fitur, start=1):
    print(f"{i}. {nama}")

data = []

for nama in fitur:
    nama_lower = nama.lower()

    if nama_lower == str(target).lower():
        status = "Periksa: nama sama dengan target"
    elif any(kata in nama_lower for kata in [
        "total_transaksi", "pendapatan", "total_harga",
        "total_bayar", "subtotal"
    ]):
        status = "Perlu diperiksa: kemungkinan terkait target"
    else:
        status = "Perlu validasi sumber input"

    data.append({
        "Nama_Fitur": nama,
        "Status_Pemeriksaan": status
    })

df = pd.DataFrame(data)

print("\nPEMERIKSAAN TARGET:")
print("Target terdapat dalam daftar fitur:", target in fitur)
print("Jumlah fitur sama dengan model:",
      len(fitur) == getattr(model, "n_features_in_", len(fitur)))

print("\nFITUR YANG PERLU DIPERIKSA:")
print(df[df["Status_Pemeriksaan"] != "Perlu validasi sumber input"])

OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
df.to_excel(OUTPUT_PATH, index=False)

print("\nDaftar fitur disimpan di:")
print(OUTPUT_PATH)
