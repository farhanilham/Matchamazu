import os
import time

from dotenv import load_dotenv
from google import genai
from google.genai import types

from prompt import KONTEKS_BISNIS
from data_penjualan import ringkasan_penjualan
from hasil_analisis import HASIL_ANALISIS


load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY"),
    http_options=types.HttpOptions(timeout=60000)
)

MODEL = "gemini-3.5-flash"
MAKS_COBA = 2


def tanya_ai(pertanyaan, data_penjualan=None):
    if not pertanyaan or not pertanyaan.strip():
        return "Pertanyaan tidak boleh kosong. Silakan ketik pertanyaanmu."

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

    for percobaan in range(1, MAKS_COBA + 1):
        try:
            print("Gemini sedang memproses pertanyaan...")

            response = client.models.generate_content(
                model=MODEL,
                contents=isi,
                config=types.GenerateContentConfig(
                    system_instruction=KONTEKS_BISNIS
                ),
            )

            if response.text:
                return response.text

            return "Maaf, AI belum menghasilkan jawaban. Silakan coba dengan pertanyaan lain."

        except Exception as e:
            print(f"Percobaan {percobaan} gagal: {e}")

            if percobaan < MAKS_COBA:
                time.sleep(2 * percobaan)

    return "Layanan AI sedang sibuk. Silakan coba lagi nanti."


if __name__ == "__main__":
    print("Tanya AI Matchamazu (ketik 'keluar' untuk berhenti)")

    while True:
        pertanyaan = input("\nPertanyaan: ")

        if pertanyaan.strip().lower() == "keluar":
            print("Terima kasih telah menggunakan Tanya AI Matchamazu!")
            break

        print("\nJawaban:", tanya_ai(pertanyaan))