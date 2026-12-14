import os
import pandas as pd

FILE_DATA = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "Dataset Matchamazu.xlsx"
)

HARI = {
    0: "Senin", 1: "Selasa", 2: "Rabu", 3: "Kamis",
    4: "Jumat", 5: "Sabtu", 6: "Minggu"
}


def rp(angka):
    return "Rp{:,.0f}".format(angka).replace(",", ".")


def ringkasan_penjualan(path=FILE_DATA):
    # Membaca dua sheet dari dataset terbaru
    t = pd.read_excel(path, sheet_name="Transaksi_Bersih")
    i = pd.read_excel(path, sheet_name="Detail_Pesanan_Bersih")

    # Pastikan tanggal terbaca sebagai tanggal
    t["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
        t["Tanggal_Waktu_Transaksi"], errors="coerce"
    )

    batal = t[t["Status_Pesanan"] == "Dibatalkan"]
    selesai = t[t["Status_Pesanan"] == "Selesai"]

    # Ambil detail pesanan hanya dari transaksi yang selesai
    item = i.merge(
        selesai[["ID_Transaksi", "Tanggal_Waktu_Transaksi"]],
        on="ID_Transaksi",
        how="inner"
    )

    item["bulan"] = item["Tanggal_Waktu_Transaksi"].dt.strftime("%Y-%m")

    # Omzet dihitung dari total transaksi selesai
    omzet = selesai["Total_Transaksi"].sum()
    per_bulan = selesai.assign(
        bulan=selesai["Tanggal_Waktu_Transaksi"].dt.strftime("%Y-%m")
    ).groupby("bulan")["Total_Transaksi"].sum()

    produk = (
        item.groupby("Nama_Produk")
        .agg(cup=("Jumlah", "sum"), omzet=("Subtotal", "sum"))
        .sort_values("cup", ascending=False)
    )

    jam = (
        selesai["Tanggal_Waktu_Transaksi"]
        .dt.hour.value_counts()
        .sort_values(ascending=False)
    )
    hari = (
        selesai["Tanggal_Waktu_Transaksi"]
        .dt.day_of_week.value_counts()
        .sort_values(ascending=False)
    )

    bayar = selesai["Metode_Pembayaran"].value_counts()

    addon = item[
        item["Tambahan"].notna()
        & (item["Tambahan"] != "Tidak Ada")
    ].groupby("Tambahan")["Jumlah"].sum().sort_values(ascending=False)

    grade = item.groupby("Tingkat")["Jumlah"].sum()

    rata_rata = omzet / len(selesai) if len(selesai) else 0

    baris = [
        f"Periode data: {t['Tanggal_Waktu_Transaksi'].min():%d-%m-%Y} sampai "
        f"{t['Tanggal_Waktu_Transaksi'].max():%d-%m-%Y}",
        f"Transaksi selesai: {len(selesai)}; dibatalkan: {len(batal)} "
        "(transaksi dibatalkan tidak dihitung dalam omzet)",
        f"Total omzet (transaksi selesai): {rp(omzet)}",
        f"Rata-rata omzet per transaksi selesai: {rp(rata_rata)}",
        "Omzet per bulan: " + "; ".join(
            f"{b}: {rp(v)}" for b, v in per_bulan.items()
        ),
        "Produk (jumlah, omzet), urut terlaris: " + "; ".join(
            f"{n}: {int(r.cup)} unit, {rp(r.omzet)}"
            for n, r in produk.iterrows()
        ),
        "Metode pembayaran (jumlah transaksi): " + "; ".join(
            f"{k}: {v}" for k, v in bayar.items()
        ),
        "Jam tersibuk (jumlah transaksi): " + "; ".join(
            f"{h}:00: {v}" for h, v in jam.head(3).items()
        ),
        "Hari tersibuk (jumlah transaksi): " + "; ".join(
            f"{HARI[h]}: {v}" for h, v in hari.items()
        ),
        "Tambahan terpopuler (jumlah unit): " + "; ".join(
            f"{k}: {int(v)}" for k, v in addon.items()
        ),
        "Tingkat (jumlah unit): " + "; ".join(
            f"{k}: {int(v)}" for k, v in grade.items()
        ),
    ]

    return "\n".join(baris)


if __name__ == "__main__":
    print(ringkasan_penjualan())