hasil_baseline = {
    "Linear Regression": {
        "MAE": 24290.106399888216,
        "RMSE": 30813.742491809586,
        "R2": 0.03896326471809686
    },
    "Random Forest Regressor": {
        "MAE": 28339.54197349043,
        "RMSE": 35304.15821122943,
        "R2": -0.26154519080587013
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
print("Random Forest belum menunjukkan performa prediksi yang baik.")
print("Linear Regression menjadi model baseline terbaik sementara.")
print("Model akan dilanjutkan ke tahap eksperimen perbaikan.")