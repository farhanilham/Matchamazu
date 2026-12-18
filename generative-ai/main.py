import os
import time
import requests

from dotenv import load_dotenv
from prompt import KONTEKS_BISNIS
from data_penjualan import ringkasan_penjualan
from hasil_analisis import HASIL_ANALISIS


load_dotenv(
    dotenv_path=os.path.join(os.path.dirname(__file__), "..", "backend", ".env"),
    override=True
)

KILAU_TOKEN = os.getenv("KILAU_JANGKAU_TOKEN")
ENDPOINT = "https://ai-kilau.jangkau.online/v1/chat/completions"
MODEL = "deepseek/free-v4.1-flash:uncensored"

MAKS_COBA = 2
TIMEOUT = 60


def tanya_ai(pertanyaan, data_penjualan=None):
    if not pertanyaan or not pertanyaan.strip():
        return "Pertanyaan tidak boleh kosong. Silakan ketik pertanyaanmu."

    if not KILAU_TOKEN:
        print("Token Kilau belum ditemukan di file .env.")
        return "Konfigurasi layanan AI belum lengkap. Silakan hubungi tim pengembang."

    # Ambil ringkasan dari dataset jika belum diberikan
    if data_penjualan is None:
        try:
            data_penjualan = ringkasan_penjualan()
        except Exception as e:
            print(f"Gagal membaca data penjualan: {e}")
            return "Data penjualan belum dapat dibaca. Silakan coba lagi nanti."

    isi = f"""
HASIL ANALISIS DATA PENJUALAN:
{HASIL_ANALISIS}

RINGKASAN DATA PENJUALAN:
{data_penjualan}

PERTANYAAN PEMILIK:
{pertanyaan}
"""

    headers = {
        "Authorization": f"Bearer {KILAU_TOKEN}",
        "Content-Type": "application/json",
    }

    payload = {
        "model": MODEL,
        "messages": [
            {"role": "system", "content": KONTEKS_BISNIS},
            {"role": "user", "content": isi},
        ],
        "max_tokens": 512,
    }

    for percobaan in range(1, MAKS_COBA + 1):
        try:
            print("Kilau sedang memproses pertanyaan...")

            response = requests.post(
                ENDPOINT,
                headers=headers,
                json=payload,
                timeout=TIMEOUT,
            )
            response.raise_for_status()

            hasil = response.json()
            jawaban = (
                hasil.get("choices", [{}])[0]
                .get("message", {})
                .get("content")
            )

            if isinstance(jawaban, str) and jawaban.strip():
                return jawaban.strip()

            print(f"Respons Kilau tidak berisi jawaban: {hasil}")
            return "Maaf, AI belum menghasilkan jawaban. Silakan coba dengan pertanyaan lain."

        except requests.exceptions.Timeout:
            print(f"Percobaan {percobaan} gagal: permintaan ke Kilau timeout.")

        except requests.exceptions.HTTPError as e:
            status = e.response.status_code if e.response is not None else "tidak diketahui"

            print(f"Percobaan {percobaan} gagal: HTTP {status}")

            if e.response is not None:
                print("Detail respons Kilau:", e.response.text[:1000])

            if status in (400, 401, 403, 404):
                break

        except requests.exceptions.RequestException as e:
            print(f"Percobaan {percobaan} gagal: {e}")

        except (ValueError, KeyError, IndexError) as e:
            print(f"Respons Kilau tidak sesuai format yang diharapkan: {e}")
            break

        if percobaan < MAKS_COBA:
            time.sleep(2 * percobaan)

    return "Layanan AI belum dapat menjawab saat ini. Silakan coba lagi nanti."


if __name__ == "__main__":
    print("Tanya AI Matchamazu (ketik 'keluar' untuk berhenti)")

    while True:
        pertanyaan = input("\nPertanyaan: ")

        if pertanyaan.strip().lower() == "keluar":
            print("Terima kasih telah menggunakan Tanya AI Matchamazu!")
            break

        print("\nJawaban:", tanya_ai(pertanyaan))
