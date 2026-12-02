import pandas as pd
import matplotlib.pyplot as plt

results = [
    {"Eksperimen": "Baseline", "Model": "Linear Regression", "MAE": 26463.462215, "RMSE": 33298.578917, "R2": -0.007727},
    {"Eksperimen": "Baseline", "Model": "Random Forest", "MAE": 28287.613333, "RMSE": 34815.165981, "R2": -0.101612},
    {"Eksperimen": "Perbaikan Model", "Model": "Linear Regression", "MAE": 26463.462215, "RMSE": 33298.578917, "R2": -0.007727},
    {"Eksperimen": "Perbaikan Model", "Model": "Random Forest", "MAE": 27578.362060, "RMSE": 34322.132482, "R2": -0.070632},
    {"Eksperimen": "Fitur Tambahan", "Model": "Linear Regression", "MAE": 26422.944951, "RMSE": 33358.927650, "R2": -0.011383},
    {"Eksperimen": "Fitur Tambahan", "Model": "Random Forest", "MAE": 27579.608983, "RMSE": 34313.281021, "R2": -0.070080},
    {"Eksperimen": "Order Status", "Model": "Linear Regression", "MAE": 26463.462215, "RMSE": 33298.578917, "R2": -0.007727},
    {"Eksperimen": "Order Status", "Model": "Random Forest", "MAE": 28287.613333, "RMSE": 34815.165981, "R2": -0.101612},
    {"Eksperimen": "Model Alternatif", "Model": "Gradient Boosting", "MAE": 28331.078233, "RMSE": 35483.034219, "R2": -0.144282},
    {"Eksperimen": "Outlier", "Model": "Linear Regression", "MAE": 26034.773897, "RMSE": 31426.072757, "R2": -0.005300},
    {"Eksperimen": "Outlier", "Model": "Random Forest", "MAE": 27041.643594, "RMSE": 32362.992350, "R2": -0.066137}
]

df = pd.DataFrame(results)

plt.figure(figsize=(12, 6))

for model in df["Model"].unique():
    model_data = df[df["Model"] == model]
    plt.plot(
        model_data["Eksperimen"],
        model_data["MAE"],
        marker="o",
        label=model
    )

plt.title("Perbandingan MAE Semua Eksperimen")
plt.xlabel("Eksperimen")
plt.ylabel("MAE")
plt.xticks(rotation=30)
plt.legend()
plt.grid(True)
plt.tight_layout()
plt.savefig("machine-learning/hasil/perbandingan_mae.png", dpi=300)
plt.show()

plt.figure(figsize=(12, 6))

for model in df["Model"].unique():
    model_data = df[df["Model"] == model]
    plt.plot(
        model_data["Eksperimen"],
        model_data["RMSE"],
        marker="o",
        label=model
    )

plt.title("Perbandingan RMSE Semua Eksperimen")
plt.xlabel("Eksperimen")
plt.ylabel("RMSE")
plt.xticks(rotation=30)
plt.legend()
plt.grid(True)
plt.tight_layout()
plt.savefig("machine-learning/hasil/perbandingan_rmse.png", dpi=300)
plt.show()

plt.figure(figsize=(12, 6))

for model in df["Model"].unique():
    model_data = df[df["Model"] == model]
    plt.plot(
        model_data["Eksperimen"],
        model_data["R2"],
        marker="o",
        label=model
    )

plt.title("Perbandingan R2 Score Semua Eksperimen")
plt.xlabel("Eksperimen")
plt.ylabel("R2 Score")
plt.xticks(rotation=30)
plt.axhline(y=0, linestyle="--")
plt.legend()
plt.grid(True)
plt.tight_layout()
plt.savefig("machine-learning/hasil/perbandingan_r2.png", dpi=300)
plt.show()

print("Visualisasi perbandingan semua eksperimen selesai.")
print("Grafik berhasil disimpan.")