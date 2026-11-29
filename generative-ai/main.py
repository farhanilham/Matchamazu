
import os
import time
from dotenv import load_dotenv
from google import genai
from google.genai import types
from prompt import KONTEKS_BISNIS
from data_penjualan import ringkasan_penjualan

# Mengambil API Key dari file .env
load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY"),
    http_options=types.HttpOptions(timeout=20000)
)

MODEL = "gemini-3.5-flash"
MAKS_COBA = 2


def tanya_ai(pertanyaan, data_penjualan=None):
    # Menangani input kosong
    if not pertanyaan or not pertanyaan.strip():
        return "Pertanyaan tidak boleh kosong. Silakan ketik pertanyaanmu."

    # Mengambil ringkasan data penjualan
    if data_penjualan is None:
        data_penjualan = ringkasan_penjualan()

    isi = f"Data penjualan:\n{data_penjualan}\n\nPertanyaan: {pertanyaan}"

    # Mengirim pertanyaan ke Gemini dengan mekanisme retry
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

            return response.text

        except Exception as e:
            print(f"Percobaan {percobaan} gagal: {e}")

            if percobaan < MAKS_COBA:
                time.sleep(2 * percobaan)

    return "Layanan AI sedang sibuk. Silakan coba lagi nanti."


# Menjalankan program
if __name__ == "__main__":
    print("Tanya AI Matchamazu (ketik 'keluar' untuk berhenti)")

    while True:
        pertanyaan = input("\nPertanyaan: ")

        if pertanyaan.strip().lower() == "keluar":
            print("Terima kasih telah menggunakan Tanya AI Matchamazu!")
            break

        print("\nJawaban:", tanya_ai(pertanyaan))
