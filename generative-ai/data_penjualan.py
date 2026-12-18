
import os
from collections import defaultdict
from datetime import datetime
from decimal import Decimal

import mysql.connector
from dotenv import load_dotenv


# Membaca konfigurasi database dari backend/.env
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ENV_PATH = os.path.join(BASE_DIR, "..", "backend", ".env")

load_dotenv(ENV_PATH, override=True)

HARI = {
    0: "Senin",
    1: "Selasa",
    2: "Rabu",
    3: "Kamis",
    4: "Jumat",
    5: "Sabtu",
    6: "Minggu"
}


def rp(angka):
    return "Rp{:,.0f}".format(float(angka or 0)).replace(",", ".")


def koneksi_database():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        port=int(os.getenv("DB_PORT", 3306))
    )


def ringkasan_penjualan():
    db = None
    cursor = None

    try:
        db = koneksi_database()
        cursor = db.cursor(dictionary=True)

        # Mengambil transaksi beserta detail produk dari MySQL
        cursor.execute("""
            SELECT
                o.id AS order_id,
                o.status,
                o.total_price,
                o.created_at,
                o.tingkat,
                o.metode_pembayaran,
                od.quantity,
                od.price AS harga_produk,
                od.tambahan,
                p.name AS product_name

            FROM orders o

            LEFT JOIN order_details od
                ON o.id = od.order_id

            LEFT JOIN products p
                ON od.product_id = p.id

            ORDER BY o.created_at ASC, o.id ASC
        """)

        hasil = cursor.fetchall()

        if not hasil:
            return "Belum ada data transaksi di database MATCHAMAZU."

        # Mengelompokkan detail berdasarkan transaksi
        transaksi = {}

        for row in hasil:
            order_id = row["order_id"]

            if order_id not in transaksi:
                transaksi[order_id] = {
                    "status": row["status"],
                    "total_price": row["total_price"] or 0,
                    "created_at": row["created_at"],
                    "tingkat": row["tingkat"],
                    "metode_pembayaran": row["metode_pembayaran"],
                    "items": []
                }

            if row["quantity"] is not None:
                transaksi[order_id]["items"].append(row)

        # Mengambil transaksi selesai dan dibatalkan
        selesai = {
            oid: data
            for oid, data in transaksi.items()
            if data["status"] == "completed"
        }

        batal = {
            oid: data
            for oid, data in transaksi.items()
            if data["status"] == "cancelled"
        }

        if not selesai:
            return (
                f"Total transaksi: {len(transaksi)}\n"
                "Belum ada transaksi selesai. "
                "Omzet belum tersedia."
            )

        # Periode data
        tanggal = [
            data["created_at"]
            for data in transaksi.values()
            if data["created_at"] is not None
        ]

        # Total omzet dari transaksi selesai
        omzet = sum(
            (Decimal(str(data["total_price"])) for data in selesai.values()),
            Decimal("0")
        )

        rata_rata = omzet / len(selesai)

        # Pengelompokan data penjualan
        per_bulan = defaultdict(Decimal)
        produk = defaultdict(lambda: {
            "jumlah": 0,
            "omzet": Decimal("0")
        })
        jam = defaultdict(int)
        hari = defaultdict(int)
        bayar = defaultdict(int)
        addon = defaultdict(int)
        grade = defaultdict(int)

        for data in selesai.values():
            waktu = data["created_at"]

            if waktu:
                bulan = waktu.strftime("%Y-%m")
                per_bulan[bulan] += Decimal(str(data["total_price"]))

                jam[waktu.hour] += 1
                hari[waktu.weekday()] += 1

            metode = data["metode_pembayaran"] or "Tidak diketahui"
            bayar[metode] += 1

            tingkat = data["tingkat"] or "Tidak diketahui"

            for item in data["items"]:
                nama = item["product_name"] or "Produk tidak diketahui"
                jumlah = int(item["quantity"] or 0)
                harga = Decimal(str(item["harga_produk"] or 0))

                produk[nama]["jumlah"] += jumlah
                produk[nama]["omzet"] += harga * jumlah

                # Menghitung tambahan pesanan
                tambahan = (item["tambahan"] or "").strip()

                if tambahan and tambahan.lower() != "tidak ada":
                    addon[tambahan] += jumlah

                # Menghitung jumlah unit berdasarkan tingkat
                grade[tingkat] += jumlah

        # Mengurutkan produk berdasarkan jumlah terjual
        produk_urut = sorted(
            produk.items(),
            key=lambda x: x[1]["jumlah"],
            reverse=True
        )

        baris = [
            f"Periode data: {min(tanggal):%d-%m-%Y} sampai "
            f"{max(tanggal):%d-%m-%Y}",

            f"Total transaksi: {len(transaksi)}; "
            f"transaksi selesai: {len(selesai)}; "
            f"dibatalkan: {len(batal)}. "
            "(Hanya transaksi selesai yang dihitung dalam omzet)",

            f"Total omzet: {rp(omzet)}",

            f"Rata-rata omzet per transaksi selesai: {rp(rata_rata)}",

            "Omzet per bulan: " + (
                "; ".join(
                    f"{bulan}: {rp(nilai)}"
                    for bulan, nilai in sorted(per_bulan.items())
                ) or "Belum tersedia"
            ),

            "Produk terlaris (jumlah, omzet produk): " + (
                "; ".join(
                    f"{nama}: {data['jumlah']} unit, "
                    f"{rp(data['omzet'])}"
                    for nama, data in produk_urut
                ) or "Belum tersedia"
            ),

            "Metode pembayaran (jumlah transaksi): " + (
                "; ".join(
                    f"{nama}: {jumlah}"
                    for nama, jumlah in sorted(
                        bayar.items(),
                        key=lambda x: x[1],
                        reverse=True
                    )
                ) or "Belum tersedia"
            ),

            "Jam tersibuk (jumlah transaksi): " + (
                "; ".join(
                    f"{waktu:02d}:00: {jumlah}"
                    for waktu, jumlah in sorted(
                        jam.items(),
                        key=lambda x: x[1],
                        reverse=True
                    )[:3]
                ) or "Belum tersedia"
            ),

            "Hari tersibuk (jumlah transaksi): " + (
                "; ".join(
                    f"{HARI[h]}: {jumlah}"
                    for h, jumlah in sorted(
                        hari.items(),
                        key=lambda x: x[1],
                        reverse=True
                    )
                ) or "Belum tersedia"
            ),

            "Tambahan terpopuler (jumlah unit): " + (
                "; ".join(
                    f"{nama}: {jumlah}"
                    for nama, jumlah in sorted(
                        addon.items(),
                        key=lambda x: x[1],
                        reverse=True
                    )
                ) or "Tidak ada data tambahan"
            ),

            "Tingkat pesanan (jumlah unit): " + (
                "; ".join(
                    f"{nama}: {jumlah}"
                    for nama, jumlah in grade.items()
                ) or "Belum tersedia"
            )
        ]

        return "\n".join(baris)

    except mysql.connector.Error as e:
        print(f"Kesalahan database: {e}")
        return "Data penjualan belum dapat diambil dari database."

    except Exception as e:
        print(f"Kesalahan saat membuat ringkasan: {e}")
        return "Ringkasan penjualan belum dapat dibuat."

    finally:
        if cursor:
            cursor.close()

        if db and db.is_connected():
            db.close()


def data_grafik_omzet_bulanan():
    db = None
    cursor = None

    try:
        db = koneksi_database()
        cursor = db.cursor(dictionary=True)

        cursor.execute("""
            SELECT
                DATE_FORMAT(created_at, '%Y-%m') AS bulan,
                SUM(total_price) AS omzet
            FROM orders
            WHERE status = 'completed'
            GROUP BY DATE_FORMAT(created_at, '%Y-%m')
            ORDER BY bulan ASC
        """)

        hasil = cursor.fetchall()

        data = []

        for row in hasil:
            bulan = datetime.strptime(row["bulan"], "%Y-%m")

            data.append({
                "label": bulan.strftime("%b %Y"),
                "nilai": float(row["omzet"] or 0)
            })

        return {
            "tipe": "bar",
            "judul": "Omzet Penjualan per Bulan",
            "data": data
        }

    except Exception as e:
        print(f"Kesalahan mengambil data grafik: {e}")
        return {
            "tipe": "bar",
            "judul": "Omzet Penjualan per Bulan",
            "data": []
        }

    finally:
        if cursor:
            cursor.close()

        if db and db.is_connected():
            db.close()


if __name__ == "__main__":
    print(ringkasan_penjualan())
