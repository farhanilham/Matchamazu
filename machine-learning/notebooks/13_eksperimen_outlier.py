import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

df["transaction_datetime"] = pd.to_datetime(df["transaction_datetime"])

df["day_of_week"] = df["transaction_datetime"].dt.day_of_week
df["day"] = df["transaction_datetime"].dt.day
df["month"] = df["transaction_datetime"].dt.month
df["hour"] = df["transaction_datetime"].dt.hour

feature_columns = [
    "day_of_week",
    "day",
    "month",
    "hour",
    "payment_method"
]

X = df[feature_columns]
y = df["total_amount"]

X = pd.get_dummies(X, columns=["payment_method"], dtype=int)

Q1 = y.quantile(0.25)
Q3 = y.quantile(0.75)
IQR = Q3 - Q1

lower_bound = Q1 - 1.5 * IQR
upper_bound = Q3 + 1.5 * IQR

df_filtered = df[
    (df["total_amount"] >= lower_bound) &
    (df["total_amount"] <= upper_bound)
].copy()

df_filtered["day_of_week"] = df_filtered["transaction_datetime"].dt.day_of_week
df_filtered["day"] = df_filtered["transaction_datetime"].dt.day
df_filtered["month"] = df_filtered["transaction_datetime"].dt.month
df_filtered["hour"] = df_filtered["transaction_datetime"].dt.hour

X_filtered = df_filtered[feature_columns]
y_filtered = df_filtered["total_amount"]

X_filtered = pd.get_dummies(
    X_filtered,
    columns=["payment_method"],
    dtype=int
)

X_filtered, X_original = X_filtered.align(
    X,
    join="left",
    axis=1,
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