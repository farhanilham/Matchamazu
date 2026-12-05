
import pandas as pd

results = [
    {
        "Eksperimen": "Baseline",
        "Model": "Linear Regression",
        "MAE": 24290.106400,
        "RMSE": 30813.742492,
        "R2 Score": 0.038963
    },
    {
        "Eksperimen": "Baseline",
        "Model": "Random Forest",
        "MAE": 28339.541973,
        "RMSE": 35304.158211,
        "R2 Score": -0.261545
    },
    {
        "Eksperimen": "Perbaikan Model",
        "Model": "Linear Regression",
        "MAE": 24290.106400,
        "RMSE": 30813.742492,
        "R2 Score": 0.038963
    },
    {
        "Eksperimen": "Perbaikan Model",
        "Model": "Random Forest Improved",
        "MAE": 27186.384492,
        "RMSE": 33696.727141,
        "R2 Score": -0.149282
    },
    {
        "Eksperimen": "Fitur Tambahan",
        "Model": "Linear Regression",
        "MAE": 24142.076033,
        "RMSE": 30917.430021,
        "R2 Score": 0.032485
    },
    {
        "Eksperimen": "Fitur Tambahan",
        "Model": "Random Forest Improved",
        "MAE": 27150.584754,
        "RMSE": 33635.280122,
        "R2 Score": -0.145094
    },
    {
        "Eksperimen": "Order Status",
        "Model": "Linear Regression",
        "MAE": 24290.106400,
        "RMSE": 30813.742492,
        "R2 Score": 0.038963
    },
    {
        "Eksperimen": "Order Status",
        "Model": "Random Forest dengan Status",
        "MAE": 28199.271232,
        "RMSE": 35107.073452,
        "R2 Score": -0.247499
    },
    {
        "Eksperimen": "Model Alternatif",
        "Model": "Gradient Boosting",
        "MAE": 27611.127231,
        "RMSE": 34510.747467,
        "R2 Score": -0.205479
    },
    {
        "Eksperimen": "Outlier",
        "Model": "Linear Regression",
        "MAE": 23363.441108,
        "RMSE": 28202.339420,
        "R2 Score": -0.017423
    },
    {
        "Eksperimen": "Outlier",
        "Model": "Random Forest",
        "MAE": 25575.162406,
        "RMSE": 30159.328858,
        "R2 Score": -0.163523
    }
]

results_df = pd.DataFrame(results)

results_df = results_df.sort_values(
    by="R2 Score",
    ascending=False
)

print("=== PERBANDINGAN SEMUA EKSPERIMEN ===")
print(results_df.to_string(index=False))

best_result = results_df.iloc[0]

print("\n=== MODEL TERBAIK BERDASARKAN R2 ===")
print("Eksperimen:", best_result["Eksperimen"])
print("Model:", best_result["Model"])
print(f"MAE: {best_result['MAE']:.2f}")
print(f"RMSE: {best_result['RMSE']:.2f}")
print(f"R2 Score: {best_result['R2 Score']:.4f}")

print("\nPerbandingan semua eksperimen selesai.")
