import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"
df = pd.read_excel(file_path, sheet_name="Transaksi_Bersih")

df = df[
    df["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

df["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
    df["Tanggal_Waktu_Transaksi"]
)

df["hour"] = df["Tanggal_Waktu_Transaksi"].dt.hour
df["day"] = df["Tanggal_Waktu_Transaksi"].dt.day
df["month"] = df["Tanggal_Waktu_Transaksi"].dt.month
df["day_of_week"] = df["Tanggal_Waktu_Transaksi"].dt.dayofweek

feature_columns = [
    "hour",
    "day",
    "month",
    "day_of_week",
    "Metode_Pembayaran"
]

X = df[feature_columns]
y = df["Total_Transaksi"]

categorical_features = ["Metode_Pembayaran"]
numerical_features = ["hour", "day", "month", "day_of_week"]

preprocessor = ColumnTransformer(
    transformers=[
        (
            "categorical",
            OneHotEncoder(handle_unknown="ignore"),
            categorical_features
        ),
        ("numerical", "passthrough", numerical_features)
    ]
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

models = {
    "Linear Regression": LinearRegression(),
    "Random Forest Improved": RandomForestRegressor(
        n_estimators=300,
        max_depth=10,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42
    )
}

results = []

for model_name, model in models.items():
    pipeline = Pipeline([
        ("preprocessor", preprocessor),
        ("model", model)
    ])

    pipeline.fit(X_train, y_train)

    predictions = pipeline.predict(X_test)

    mae = mean_absolute_error(y_test, predictions)
    rmse = np.sqrt(mean_squared_error(y_test, predictions))
    r2 = r2_score(y_test, predictions)

    results.append({
        "Model": model_name,
        "MAE": mae,
        "RMSE": rmse,
        "R2 Score": r2
    })

results_df = pd.DataFrame(results)

print("=== INFORMASI DATA ===")
print("Jumlah transaksi:", len(df))
print("Data training:", len(X_train))
print("Data testing:", len(X_test))

print("\n=== HASIL EKSPERIMEN PERBAIKAN MODEL ===")
print(results_df.to_string(index=False))

print("\nEksperimen perbaikan model selesai.")