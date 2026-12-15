
from pathlib import Path
from datetime import datetime
from typing import Literal

import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field


ROOT = Path(__file__).resolve().parents[2]
MODEL_PATH = ROOT / "machine-learning" / "hasil" / "model_terbaik_matchamazu.joblib"

bundle = joblib.load(MODEL_PATH)

model = bundle["model"]
fitur_model = list(bundle["fitur"])

app = FastAPI(
    title="Matchamazu Prediction API",
    description="API untuk memprediksi total transaksi Matchamazu",
    version="1.0.0"
)


class ItemPesanan(BaseModel):
    nama_produk: str
    tingkat: str
    jumlah: int = Field(gt=0)
    tambahan: str = "Tidak Ada"


class DataPesanan(BaseModel):
    items: list[ItemPesanan] = Field(min_length=1)
    waktu_pesanan: datetime
    metode_pembayaran: Literal["Cash", "Qris"]


@app.get("/")
def home():
    return {
        "message": "Matchamazu Prediction API aktif",
        "model": bundle.get("nama_model", "Linear Regression")
    }


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "model_loaded": model is not None,
        "jumlah_fitur": len(fitur_model)
    }


@app.post("/predict")
def predict(data: DataPesanan):
    detail = pd.DataFrame(
        [item.model_dump() for item in data.items]
    )

    detail["tambahan"] = detail["tambahan"].fillna("Tidak Ada")
    detail["nama_produk"] = detail["nama_produk"].fillna("Tidak Diketahui")
    detail["tingkat"] = detail["tingkat"].fillna("Tidak Diketahui")

    input_model = pd.DataFrame(
        [[0] * len(fitur_model)],
        columns=fitur_model
    )

    input_model["Jumlah_Baris"] = len(detail)
    input_model["Total_Jumlah"] = detail["jumlah"].sum()
    input_model["Jumlah_Produk_Unik"] = detail["nama_produk"].nunique()
    input_model["Jumlah_Tingkat_Unik"] = detail["tingkat"].nunique()

    input_model["Jumlah_Baris_Dengan_Tambahan"] = (
        detail["tambahan"].astype(str).str.strip().str.casefold()
        != "tidak ada"
    ).sum()

    for _, baris in detail.iterrows():
        nama_produk = f"Produk_{baris['nama_produk']}"
        nama_tingkat = f"Tingkat_{baris['tingkat']}"
        nama_tambahan = f"Tambahan_{baris['tambahan']}"

        for nama_fitur in [
            nama_produk,
            nama_tingkat,
            nama_tambahan
        ]:
            if nama_fitur not in fitur_model:
                raise HTTPException(
                    status_code=422,
                    detail=f"Kategori tidak dikenali model: {nama_fitur}"
                )

            input_model.loc[0, nama_fitur] += 1

    waktu = data.waktu_pesanan

    input_model["Jam"] = waktu.hour
    input_model["Hari_Dalam_Minggu"] = waktu.weekday()
    input_model["Bulan"] = waktu.month

    nama_metode = f"Metode_Pembayaran_{data.metode_pembayaran}"

    if nama_metode not in fitur_model:
        raise HTTPException(
            status_code=422,
            detail=f"Metode pembayaran tidak dikenali: {data.metode_pembayaran}"
        )

    input_model.loc[0, nama_metode] = 1
    input_model = input_model[fitur_model]

    hasil_prediksi = float(model.predict(input_model)[0])

    return {
        "status": "success",
        "prediksi_total_transaksi": round(hasil_prediksi),
        "mata_uang": "IDR"
    }
