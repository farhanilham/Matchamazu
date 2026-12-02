import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor

from sklearn.metrics import mean_absolute_error
from sklearn.metrics import mean_squared_error
from sklearn.metrics import r2_score

# Membaca dataset
file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

# Mengolah fitur waktu
df["transaction_datetime"] = pd.to_datetime(
    df["transaction_datetime"]
)

df["hour"] = df["transaction_datetime"].dt.hour
df["day"] = df["transaction_datetime"].dt.day
df["month"] = df["transaction_datetime"].dt.month
df["day_of_week"] = df["transaction_datetime"].dt.day_of_week

# Mengubah payment method menjadi numerik
df = pd.get_dummies(
    df,
    columns=["payment_method"],
    dtype=int
)

# Menentukan fitur
feature_columns = [
    "hour",
    "day",
    "month",
    "day_of_week",
]

payment_columns = [
    column for column in df.columns
    if column.startswith("payment_method_")
]

feature_columns.extend(payment_columns)

X = df[feature_columns]
y = df["total_amount"]

# Membagi data training dan testing
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Melatih Linear Regression
linear_model = LinearRegression()
linear_model.fit(X_train, y_train)

# Melatih Random Forest
random_forest_model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)
random_forest_model.fit(X_train, y_train)

# Melakukan prediksi
linear_predictions = linear_model.predict(X_test)
random_forest_predictions = random_forest_model.predict(X_test)

# Evaluasi Linear Regression
linear_mae = mean_absolute_error(
    y_test,
    linear_predictions
)

linear_rmse = mean_squared_error(
    y_test,
    linear_predictions
) ** 0.5

linear_r2 = r2_score(
    y_test,
    linear_predictions
)

# Evaluasi Random Forest
rf_mae = mean_absolute_error(
    y_test,
    random_forest_predictions
)

rf_rmse = mean_squared_error(
    y_test,
    random_forest_predictions
) ** 0.5

rf_r2 = r2_score(
    y_test,
    random_forest_predictions
)

# Menampilkan hasil
print("=== EVALUASI LINEAR REGRESSION ===")
print("MAE:", linear_mae)
print("RMSE:", linear_rmse)
print("R2 Score:", linear_r2)

print("\n=== EVALUASI RANDOM FOREST ===")
print("MAE:", rf_mae)
print("RMSE:", rf_rmse)
print("R2 Score:", rf_r2)

print("\nEvaluasi model selesai.")