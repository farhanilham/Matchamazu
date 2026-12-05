
import pandas as pd
import matplotlib.pyplot as plt
import os

results = [
    {"Eksperimen": "Baseline", "Model": "Linear Regression", "MAE": 24290.106400, "RMSE": 30813.742492, "R2": 0.038963},
    {"Eksperimen": "Baseline", "Model": "Random Forest", "MAE": 28339.541973, "RMSE": 35304.158211, "R2": -0.261545},
    {"Eksperimen": "Perbaikan Model", "Model": "Linear Regression", "MAE": 24290.106400, "RMSE": 30813.742492, "R2": 0.038963},
    {"Eksperimen": "Perbaikan Model", "Model": "Random Forest Improved", "MAE": 27186.384492, "RMSE": 33696.727141, "R2": -0.149282},
    {"Eksperimen": "Fitur Tambahan", "Model": "Linear Regression", "MAE": 24142.076033, "RMSE": 30917.430021, "R2": 0.032485},
    {"Eksperimen": "Fitur Tambahan", "Model": "Random Forest Improved", "MAE": 27150.584754, "RMSE": 33635.280122, "R2": -0.145094},
    {"Eksperimen": "Order Status", "Model": "Linear Regression", "MAE": 24290.106400, "RMSE": 30813.742492, "R2": 0.038963},
    {"Eksperimen": "Order Status", "Model": "Random Forest dengan Status", "MAE": 28199.271232, "RMSE": 35107.073452, "R2": -0.247499},
    {"Eksperimen": "Model Alternatif", "Model": "Gradient Boosting", "MAE": 27611.127231, "RMSE": 34510.747467, "R2": -0.205479},
    {"Eksperimen": "Outlier", "Model": "Linear Regression", "MAE": 23363.441108, "RMSE": 28202.339420, "R2": -0.017423},
    {"Eksperimen": "Outlier", "Model": "Random Forest", "MAE": 25575.162406, "RMSE": 30159.328858, "R2": -0.163523}
]

df = pd.DataFrame(results)

output_folder = "machine-learning/hasil"
os.makedirs(output_folder, exist_ok=True)

metrics = [
    ("MAE", "Perbandingan MAE Semua Eksperimen", "mae"),
    ("RMSE", "Perbandingan RMSE Semua Eksperimen", "rmse"),
    ("R2", "Perbandingan R2 Score Semua Eksperimen", "r2")
]

for metric, title, filename in metrics:
    plt.figure(figsize=(12, 6))

    for model in df["Model"].unique():
        model_data = df[df["Model"] == model]

        plt.plot(
            model_data["Eksperimen"],
            model_data[metric],
            marker="o",
            label=model
        )

    plt.title(title)
    plt.xlabel("Eksperimen")
    plt.ylabel(metric)
    plt.xticks(rotation=30)

    if metric == "R2":
        plt.axhline(y=0, linestyle="--")

    plt.legend()
    plt.grid(True)
    plt.tight_layout()

    plt.savefig(
        f"{output_folder}/perbandingan_{filename}.png",
        dpi=300,
        bbox_inches="tight"
    )

    plt.show()
    plt.close()

df.to_csv(
    f"{output_folder}/hasil_perbandingan_eksperimen.csv",
    index=False
)

print("Visualisasi dan tabel hasil berhasil disimpan.")
print(f"Lokasi hasil: {output_folder}")
