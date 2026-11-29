import os
import pandas as pd

FILE_DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "Matchamazu_Clean_Dataset.xlsx")
HARI = {0: "Senin", 1: "Selasa", 2: "Rabu", 3: "Kamis", 4: "Jumat", 5: "Sabtu", 6: "Minggu"}


def rp(angka):
    return "Rp{:,.0f}".format(angka).replace(",", ".")


def ringkasan_penjualan(path=FILE_DATA):
    t = pd.read_excel(path, sheet_name="Transactions_Clean")
    i = pd.read_excel(path, sheet_name="Order_Items_Clean")

    batal = t[t["order_status"] == "Dibatalkan"]
    selesai = t[t["order_status"] == "Selesai"]
    # Hanya item dari transaksi yang selesai; item tanpa transaksi otomatis terbuang
    item = i.merge(selesai[["transaction_id", "transaction_datetime", "payment_method"]], on="transaction_id")
    item["bulan"] = item["transaction_datetime"].dt.strftime("%Y-%m")

    omzet = item["subtotal"].sum()
    per_bulan = item.groupby("bulan")["subtotal"].sum()
    produk = item.groupby("product_name").agg(cup=("quantity", "sum"), omzet=("subtotal", "sum")).sort_values("cup", ascending=False)
    jam = selesai["transaction_datetime"].dt.hour.value_counts().sort_values(ascending=False)
    hari = selesai["transaction_datetime"].dt.day_of_week.value_counts().sort_values(ascending=False)
    bayar = selesai["payment_method"].value_counts()
    addon = item[item["additional"] != "Tidak Ada"].groupby("additional")["quantity"].sum().sort_values(ascending=False)
    grade = item.groupby("grade")["quantity"].sum()

    baris = [
        f"Periode data: {t['transaction_datetime'].min():%d-%m-%Y} sampai {t['transaction_datetime'].max():%d-%m-%Y}",
        f"Transaksi selesai: {len(selesai)}; dibatalkan: {len(batal)} (tidak dihitung dalam omzet)",
        f"Total omzet (transaksi selesai): {rp(omzet)}",
        f"Rata-rata omzet per transaksi selesai: {rp(omzet / len(selesai))}",
        "Omzet per bulan: " + "; ".join(f"{b}: {rp(v)}" for b, v in per_bulan.items()),
        "Produk (jumlah cup, omzet), urut terlaris: " + "; ".join(f"{n}: {int(r.cup)} cup, {rp(r.omzet)}" for n, r in produk.iterrows()),
        "Metode pembayaran (jumlah transaksi): " + "; ".join(f"{k}: {v}" for k, v in bayar.items()),
        "Jam tersibuk (jumlah transaksi): " + "; ".join(f"{h}:00: {v}" for h, v in jam.head(3).items()),
        "Hari tersibuk (jumlah transaksi): " + "; ".join(f"{HARI[h]}: {v}" for h, v in hari.items()),
        "Add-on terpopuler (jumlah cup): " + "; ".join(f"{k}: {int(v)}" for k, v in addon.items()),
        "Grade (jumlah cup): " + "; ".join(f"{k}: {int(v)}" for k, v in grade.items()),
    ]
    return "\n".join(baris)


if __name__ == "__main__":
    print(ringkasan_penjualan())
