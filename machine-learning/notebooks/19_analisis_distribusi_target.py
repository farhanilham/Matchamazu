
import pandas as pd
import matplotlib.pyplot as plt

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(
    file_path,
    sheet_name="Transaksi_Bersih"
)

# Gunakan transaksi yang selesai saja
df = df[
    df["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

print("=== DISTRIBUSI TOTAL TRANSAKSI ===")
print("Jumlah transaksi selesai:", len(df))
print(df["Total_Transaksi"].describe())

print("\n=== FREKUENSI NILAI TRANSAKSI ===")
print(
    df["Total_Transaksi"]
    .value_counts()
    .head(20)
)

plt.figure(figsize=(10, 6))

plt.hist(
    df["Total_Transaksi"],
    bins=30,
    edgecolor="black"
)

plt.title("Distribusi Total Transaksi Matchamazu")
plt.xlabel("Total Transaksi (Rp)")
plt.ylabel("Frekuensi")
plt.grid(axis="y", alpha=0.3)
plt.tight_layout()

plt.savefig(
    "machine-learning/hasil/distribusi_total_transaksi.png",
    dpi=300,
    bbox_inches="tight"
)

plt.show()
plt.close()

print("\nAnalisis distribusi selesai.")
print("Grafik tersimpan di machine-learning/hasil/")
