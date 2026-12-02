import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor

file_path = "machine-learning/dataset/Matchamazu_Clean_Dataset.xlsx"
df = pd.read_excel(file_path)

df["transaction_datetime"] = pd.to_datetime(df["transaction_datetime"])

df["hour"] = df["transaction_datetime"].dt.hour
df["day"] = df["transaction_datetime"].dt.day
df["month"] = df["transaction_datetime"].dt.month
df["day_of_week"] = df["transaction_datetime"].dt.dayofweek

df = pd.get_dummies(df, columns=["payment_method"], dtype=int)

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

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

linear_model = LinearRegression()
linear_model.fit(X_train, y_train)

random_forest_model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)
random_forest_model.fit(X_train, y_train)

print("Training model selesai.")
print("Linear Regression berhasil dilatih.")
print("Random Forest Regressor berhasil dilatih.")

print("\nJumlah data training:", len(X_train))
print("Jumlah data testing:", len(X_test))