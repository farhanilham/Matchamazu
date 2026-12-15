
from fastapi import FastAPI
from pydantic import BaseModel
from main import tanya_ai

# Membuat aplikasi FastAPI
app = FastAPI(
    title="Tanya AI Matchamazu",
    description="API untuk fitur Generative AI Matchamazu",
    version="1.0.0"
)


# Format pertanyaan yang diterima API
class TanyaRequest(BaseModel):
    pertanyaan: str


# Endpoint untuk Tanya AI
@app.post("/tanya-ai")
def proses_tanya_ai(request: TanyaRequest):

    jawaban = tanya_ai(request.pertanyaan)

    return {
        "jawaban": jawaban
    }
