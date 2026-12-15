import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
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

base_features = [
    "hour",
    "day",
    "month",
    "day_of_week",
    "Metode_Pembayaran"
]

features_with_status = base_features + ["Status_Pesanan"]

experiments = [
    ("Tanpa Order Status", base_features),
    ("Dengan Order Status", features_with_status)
]

results = []

for experiment_name, feature_list in experiments:
    X = df[feature_list].copy()
    y = df["Total_Transaksi"]

    categorical_columns = [
        column for column in ["Metode_Pembayaran", "Status_Pesanan"]
        if column in X.columns
    ]

    X = pd.get_dummies(
        X,
        columns=categorical_columns,
        dtype=int
    )

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42
    )

    models = {
        "Linear Regression": LinearRegression(),
        "Random Forest": RandomForestRegressor(
            n_estimators=100,
            random_state=42
        )
    }

    for model_name, model in models.items():
        model.fit(X_train, y_train)
        predictions = model.predict(X_test)

        mae = mean_absolute_error(y_test, predictions)
        rmse = mean_squared_error(y_test, predictions) ** 0.5
        r2 = r2_score(y_test, predictions)

        results.append({
            "Eksperimen": experiment_name,
            "Model": model_name,
            "MAE": mae,
            "RMSE": rmse,
            "R2 Score": r2
        })

results_df = pd.DataFrame(results)

print("=== INFORMASI DATA ===")
print("Jumlah transaksi:", len(df))

print("\n=== HASIL EKSPERIMEN ORDER STATUS ===")
print(results_df.to_string(index=False))

print("\nEksperimen order status selesai.")