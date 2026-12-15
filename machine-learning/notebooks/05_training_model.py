
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor

from sklearn.metrics import mean_absolute_error
from sklearn.metrics import mean_squared_error
from sklearn.metrics import r2_score

# Membaca dataset terbaru
file_path = "machine-learning/dataset/Dataset Matchamazu.xlsx"

df = pd.read_excel(
    file_path,
    sheet_name="Transaksi_Bersih"
)

# Menggunakan transaksi selesai
df = df[
    df["Status_Pesanan"].astype(str).str.strip().str.casefold()
    == "selesai"
].copy()

# Mengolah fitur waktu
df["Tanggal_Waktu_Transaksi"] = pd.to_datetime(
    df["Tanggal_Waktu_Transaksi"]
)

df["hour"] = df["Tanggal_Waktu_Transaksi"].dt.hour
df["day"] = df["Tanggal_Waktu_Transaksi"].dt.day
df["month"] = df["Tanggal_Waktu_Transaksi"].dt.month
df["day_of_week"] = df["Tanggal_Waktu_Transaksi"].dt.day_of_week

# Mengubah metode pembayaran menjadi numerik
df = pd.get_dummies(
    df,
    columns=["Metode_Pembayaran"],
    dtype=int
)

# Menentukan fitur
feature_columns = [
    "hour",
    "day",
    "month",
    "day_of_week"
]

payment_columns = [
    column for column in df.columns
    if column.startswith("Metode_Pembayaran_")
]

feature_columns.extend(payment_columns)

X = df[feature_columns]
y = df["Total_Transaksi"]

# Membagi data training dan testing
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Training Linear Regression
linear_model = LinearRegression()
linear_model.fit(X_train, y_train)

# Training Random Forest
random_forest_model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)

random_forest_model.fit(X_train, y_train)

# Melakukan prediksi
linear_predictions = linear_model.predict(X_test)
rf_predictions = random_forest_model.predict(X_test)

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
    rf_predictions
)

rf_rmse = mean_squared_error(
    y_test,
    rf_predictions
) ** 0.5

rf_r2 = r2_score(
    y_test,
    rf_predictions
)

# Menampilkan hasil
print("=== INFORMASI DATA ===")
print("Jumlah transaksi:", len(df))
print("Jumlah data training:", len(X_train))
print("Jumlah data testing:", len(X_test))
print("Fitur:", feature_columns)

print("\n=== EVALUASI LINEAR REGRESSION ===")
print("MAE:", linear_mae)
print("RMSE:", linear_rmse)
print("R2 Score:", linear_r2)

print("\n=== EVALUASI RANDOM FOREST ===")
print("MAE:", rf_mae)
print("RMSE:", rf_rmse)
print("R2 Score:", rf_r2)

print("\nTraining dan evaluasi model selesai.")
