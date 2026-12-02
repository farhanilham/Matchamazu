import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

df["transaction_datetime"] = pd.to_datetime(df["transaction_datetime"])

df["hour"] = df["transaction_datetime"].dt.hour
df["day"] = df["transaction_datetime"].dt.day
df["month"] = df["transaction_datetime"].dt.month
df["day_of_week"] = df["transaction_datetime"].dt.day_of_week

base_features = [
    "hour",
    "day",
    "month",
    "day_of_week",
    "payment_method"
]

features_with_status = base_features.copy()

if "order_status" in df.columns:
    features_with_status.append("order_status")

experiments = [
    ("Tanpa Order Status", base_features),
    ("Dengan Order Status", features_with_status)
]

results = []

for experiment_name, feature_list in experiments:
    X = df[feature_list].copy()
    y = df["total_amount"]

    categorical_columns = [
        column for column in ["payment_method", "order_status"]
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

print("=== HASIL EKSPERIMEN ORDER STATUS ===")
print(results_df.to_string(index=False))

print("\nEksperimen order status selesai.")