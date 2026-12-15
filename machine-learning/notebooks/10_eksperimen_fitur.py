import pandas as pd
import numpy as np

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

df["is_weekend"] = df["day_of_week"].isin([5, 6]).astype(int)

feature_columns = [
    "hour",
    "day",
    "month",
    "day_of_week",
    "is_weekend",
    "Metode_Pembayaran"
]

X = df[feature_columns]
X = pd.get_dummies(X, columns=["Metode_Pembayaran"], dtype=int)

y = df["Total_Transaksi"]

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

models = {
    "Linear Regression": LinearRegression(),
    "Random Forest Improved": RandomForestRegressor(
        n_estimators=200,
        max_depth=10,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42
    )
}

results = []

for name, model in models.items():
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)

    mae = mean_absolute_error(y_test, predictions)
    rmse = np.sqrt(mean_squared_error(y_test, predictions))
    r2 = r2_score(y_test, predictions)

    results.append({
        "Model": name,
        "MAE": mae,
        "RMSE": rmse,
        "R2 Score": r2
    })

result_df = pd.DataFrame(results)

print("=== INFORMASI DATA ===")
print("Jumlah transaksi:", len(df))
print("Data training:", len(X_train))
print("Data testing:", len(X_test))
print("Fitur:", list(X.columns))

print("\n=== HASIL EKSPERIMEN FITUR TAMBAHAN ===")
print(result_df.to_string(index=False))

print("\nEksperimen fitur tambahan selesai.")