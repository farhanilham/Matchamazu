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

df["day_of_week"] = df["Tanggal_Waktu_Transaksi"].dt.dayofweek
df["day"] = df["Tanggal_Waktu_Transaksi"].dt.day
df["month"] = df["Tanggal_Waktu_Transaksi"].dt.month
df["hour"] = df["Tanggal_Waktu_Transaksi"].dt.hour

feature_columns = [
    "day_of_week",
    "day",
    "month",
    "hour",
    "Metode_Pembayaran"
]

Q1 = df["Total_Transaksi"].quantile(0.25)
Q3 = df["Total_Transaksi"].quantile(0.75)
IQR = Q3 - Q1

lower_bound = Q1 - 1.5 * IQR
upper_bound = Q3 + 1.5 * IQR

df_filtered = df[
    (df["Total_Transaksi"] >= lower_bound) &
    (df["Total_Transaksi"] <= upper_bound)
].copy()

X = df[feature_columns]
X = pd.get_dummies(X, columns=["Metode_Pembayaran"], dtype=int)
y = df["Total_Transaksi"]

X_filtered = df_filtered[feature_columns]
X_filtered = pd.get_dummies(
    X_filtered,
    columns=["Metode_Pembayaran"],
    dtype=int
)
y_filtered = df_filtered["Total_Transaksi"]

X_filtered = X_filtered.reindex(
    columns=X.columns,
    fill_value=0
)

X_train, X_test, y_train, y_test = train_test_split(
    X_filtered,
    y_filtered,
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

results = []

for model_name, model in models.items():
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)

    mae = mean_absolute_error(y_test, predictions)
    rmse = mean_squared_error(y_test, predictions) ** 0.5
    r2 = r2_score(y_test, predictions)

    results.append({
        "Model": model_name,
        "MAE": mae,
        "RMSE": rmse,
        "R2 Score": r2
    })

results_df = pd.DataFrame(results)

print("=== ANALISIS OUTLIER ===")
print("Jumlah data awal:", len(df))
print("Jumlah data setelah filtering:", len(df_filtered))
print("Jumlah data outlier:", len(df) - len(df_filtered))
print("Batas bawah:", lower_bound)
print("Batas atas:", upper_bound)

print("\n=== HASIL EKSPERIMEN OUTLIER ===")
print(results_df.to_string(index=False))

print("\nEksperimen outlier selesai.")