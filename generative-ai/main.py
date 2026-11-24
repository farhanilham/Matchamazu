
import os
from dotenv import load_dotenv
from google import genai

# Membaca API key
load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

# Menghubungkan ke Gemini
client = genai.Client(api_key=api_key)

print("Menghubungkan ke Gemini...")

try:
    response = client.models.generate_content(
    model="gemini-3.1-flash-lite",
    contents="Apa itu Generative AI? Jelaskan dengan bahasa sederhana."
)

    print("\nJawaban Gemini:")
    print(response.text)

except Exception as e:
    print("\nTerjadi kesalahan:")
    print(e)
