import os
import time 
from dotenv import load_dotenv
from google import genai

# Membaca API key
load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

# Menghubungkan ke Gemini
client = genai.Client(api_key=api_key)

print("Menghubungkan ke Gemini...")

MAKS_COBA = 4  

for percobaan in range(1, MAKS_COBA + 1):  
    try:
        response = client.models.generate_content(
            model="gemini-3.8-flash",
            contents="Apa itu Generative AI? Jelaskan dengan bahasa sederhana."
        )

        print("\nJawaban Gemini:")
        print(response.text)
        break 

    except Exception as e:
        print("\nTerjadi kesalahan:")
        print(e)

        if percobaan < MAKS_COBA:
            tunggu = 5 * percobaan
            print(f"\nMencoba lagi dalam {tunggu} detik... (percobaan {percobaan}/{MAKS_COBA})")
            time.sleep(tunggu)
        else:
            print("\nLayanan AI sedang sibuk. Silakan coba lagi nanti.")