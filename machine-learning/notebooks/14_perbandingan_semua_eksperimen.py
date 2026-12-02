import pandas as pd

results = [
    {
        "Eksperimen": "Baseline",
        "Model": "Linear Regression",
        "MAE": 26463.462215,
        "RMSE": 33298.578917,
        "R2 Score": -0.007727
    },
    {
        "Eksperimen": "Baseline",
        "Model": "Random Forest",
        "MAE": 28287.613333,
        "RMSE": 34815.165981,
        "R2 Score": -0.101612
    },
    {
        "Eksperimen": "Perbaikan Model",
        "Model": "Linear Regression",
        "MAE": 26463.462215,
        "RMSE": 33298.578917,
        "R2 Score": -0.007727
    },
    {
        "Eksperimen": "Perbaikan Model",
        "Model": "Random Forest",
        "MAE": 27578.362060,
        "RMSE": 34322.132482,
        "R2 Score": -0.070632
    },
    {
        "Eksperimen": "Fitur Tambahan",
        "Model": "Linear Regression",
        "MAE": 26422.944951,
        "RMSE": 33358.927650,
        "R2 Score": -0.011383
    },
    {
        "Eksperimen": "Fitur Tambahan",
        "Model": "Random Forest",
        "MAE": 27579.608983,
        "RMSE": 34313.281021,
        "R2 Score": -0.070080
    },
    {
        "Eksperimen": "Order Status",
        "Model": "Linear Regression",
        "MAE": 26463.462215,
        "RMSE": 33298.578917,
        "R2 Score": -0.007727
    },
    {
        "Eksperimen": "Order Status",
        "Model": "Random Forest",
        "MAE": 28287.613333,
        "RMSE": 34815.165981,
        "R2 Score": -0.101612
    },
    {
        "Eksperimen": "Model Alternatif",
        "Model": "Gradient Boosting",
        "MAE": 28331.078233,
        "RMSE": 35483.034219,
        "R2 Score": -0.144282
    },
    {
        "Eksperimen": "Outlier",
        "Model": "Linear Regression",
        "MAE": 26034.773897,
        "RMSE": 31426.072757,
        "R2 Score": -0.005300
    },
    {
        "Eksperimen": "Outlier",
        "Model": "Random Forest",
        "MAE": 27041.643594,
        "RMSE": 32362.992350,
        "R2 Score": -0.066137
    }
]

results_df = pd.DataFrame(results)

results_df = results_df.sort_values(
    by="MAE",
    ascending=True
)

print("=== PERBANDINGAN SEMUA EKSPERIMEN ===")
print(results_df.to_string(index=False))

best_result = results_df.iloc[0]

print("\n=== HASIL TERBAIK ===")
print("Eksperimen:", best_result["Eksperimen"])
print("Model:", best_result["Model"])
print("MAE:", best_result["MAE"])
print("RMSE:", best_result["RMSE"])
print("R2 Score:", best_result["R2 Score"])

print("\nPerbandingan semua eksperimen selesai.")