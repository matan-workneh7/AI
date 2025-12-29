import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

data = pd.read_csv('backend/data/heart_disease_uci.csv')
data = data.drop(columns=['id'])
data = data.dropna()

import joblib

data['num'] = (data['num'] > 0).astype(int)
data = pd.get_dummies(data, drop_first=True)

X = data.drop(columns=['num'])
y = data['num']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestClassifier(n_estimators=100, class_weight='balanced', random_state=42)
model.fit(X_train, y_train)

dt_predictions = model.predict(X_test)

print("Decision Tree Accuracy:", accuracy_score(y_test, dt_predictions))
print(classification_report(y_test, dt_predictions))

joblib.dump(model, 'random_forest_model.pkl')
print("Random Forest model saved successfully!")
