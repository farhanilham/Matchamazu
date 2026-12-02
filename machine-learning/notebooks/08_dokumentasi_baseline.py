hasil_baseline = {
    "Linear Regression": {
        "MAE": 26463.4622114577463,
        "RMSE": 33298.57891741055,
        "R2": -0.007727266415665346
    },
    "Random Forest Regressor": {
        "MAE": 28287.613333333335,
        "RMSE": 34815.16598065042,
        "R2": -0.10161172714819178
    }
}

print("=== HASIL BASELINE MODEL ===")

for model, metrik in hasil_baseline.items():
    print(f"\nModel: {model}")
    print(f"MAE: {metrik['MAE']:.2f}")
    print(f"RMSE: {metrik['RMSE']:.2f}")
    print(f"R2 Score: {metrik['R2']:.4f}")

print("\n=== KESIMPULAN ===")
print("Linear Regression memiliki hasil baseline lebih baik.")
print("Kedua model belum menunjukkan performa prediksi yang baik.")
print("Model akan dilanjutkan ke tahap eksperimen perbaikan.")