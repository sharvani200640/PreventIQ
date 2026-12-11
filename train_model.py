import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    roc_auc_score,
    average_precision_score
)

# 1. Load dataset
df = pd.read_csv("data/diabetes_binary_health_indicators_BRFSS2015.csv")

print("Dataset shape:", df.shape)
print("Missing values:", df.isnull().sum().sum())

# 2. Select features
features = [
    "Age",
    "BMI",
    "HighBP",
    "HighChol",
    "Smoker",
    "PhysActivity",
    "HeartDiseaseorAttack",
    "GenHlth",
    "Fruits",
    "Veggies"
]

# 3. Prepare data
df = df.dropna(subset=features + ["Diabetes_binary"])

X = df[features]
y = df["Diabetes_binary"]

# 4. Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# 5. Train model
model = RandomForestClassifier(
    n_estimators=100,
    max_depth=12,
    class_weight="balanced",
    random_state=42,
    n_jobs=-1
)

print("Training model...")
model.fit(X_train, y_train)

# 6. Evaluate model
predictions = model.predict(X_test)
scores = model.predict_proba(X_test)[:, 1]

print("Accuracy:", accuracy_score(y_test, predictions))

print("\nClassification Report:")
print(classification_report(y_test, predictions))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, predictions))

print("\nROC-AUC:", roc_auc_score(y_test, scores))
print("Average Precision:", average_precision_score(y_test, scores))

# 7. Save model
joblib.dump(model, "model.pkl")

# 8. Save feature names
joblib.dump(features, "features.pkl")

print("\nModel saved successfully!")