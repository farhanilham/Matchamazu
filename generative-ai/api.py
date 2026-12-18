
from fastapi import FastAPI
from pydantic import BaseModel

from main import tanya_ai
from data_penjualan import data_grafik_omzet_bulanan


app = FastAPI(
    title="Tanya AI Matchamazu",
    description="API untuk fitur Generative AI Matchamazu",
    version="1.0.0"
)


class TanyaRequest(BaseModel):
    pertanyaan: str


@app.post("/tanya-ai")
def proses_tanya_ai(request: TanyaRequest):

    jawaban = tanya_ai(request.pertanyaan)

    grafik = None

    # Menampilkan grafik jika pertanyaan berkaitan dengan omzet
    kata_kunci_omzet = [
        "omzet",
        "penjualan",
        "pendapatan",
        "revenue",
        "grafik",
        "chart"
    ]

    if any(
        kata in request.pertanyaan.lower()
        for kata in kata_kunci_omzet
    ):
        grafik = data_grafik_omzet_bulanan()

    return {
        "jawaban": jawaban,
        "grafik": grafik
    }
