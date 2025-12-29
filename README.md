# Heart Vision AI — Clinical Heart Disease Predictor

Heart Vision AI is a full-stack machine learning application designed to predict the risk of heart disease based on clinical patient data. The system utilizes multiple trained intelligence engines to analyze patient characteristics and provide real-time diagnostic probabilities.

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![Scikit-Learn](https://img.shields.io/badge/scikit--learn-%23F7931E.svg?style=for-the-badge&logo=scikit-learn&logoColor=white)

## 🎯 Project Overview

This project implements three distinct machine learning models trained on the **UCI Heart Disease Dataset**, featuring clinical data from Cleveland, Hungary, and VA Long Beach. 

### Key Features:
*   **Multi-Model Analysis**: Choose between Logistic Regression, Random Forest, and Decision Tree engines.
*   **Real-time Probability**: Get a confidence score (%) alongside the binary diagnosis.
*   **High Performance**: Logistic Regression model achieves **90% accuracy** on clinical validation data.
*   **Modern Interface**: A glassmorphic dark-mode dashboard for a premium medical software feel.

## 🧠 Intelligence Engines

The core of Heart Vision AI consists of three serialized models (`.pkl` format):

| Model | Accuracy | Target Use Case |
| :--- | :--- | :--- |
| **Logistic Regression** | **90%** | Most reliable clinical prediction (Current Default). |
| **Random Forest** | **87%** | Excellent for complex interactions between symptoms. |
| **Decision Tree** | **78%** | Simple, interpretable logic flow. |

## 📁 Project Structure

```text
├── backend/
│   ├── api.py           # Flask REST API
│   ├── models/          # Trained Serialized Models (.pkl)
│   └── data/            # Clinical Dataset (UCI)
├── frontend/
│   ├── src/             # React (Vite) Components
│   └── App.css          # Modern UI Styles
├── ML1-Logisticregression.py  # Model Training Scripts
├── ML2-Decisiontree.py
└── ML3-Randomforest.py
```

## 🚀 Getting Started

### Prerequisites
*   Python 3.10+
*   Node.js & npm
*   Python packages: `pandas`, `flask`, `flask-cors`, `scikit-learn`, `joblib`

### 1. Start the AI Brain (Backend)
```bash
cd backend
python3 api.py
```
The API will run on `http://localhost:5000`.

### 2. Start the AI Interface (Frontend)
```bash
cd frontend
npm install
npm run dev
```
The dashboard will be available at `http://localhost:5173`.

## 📊 Dataset Specifications
*   **Total Samples**: 920 patients
*   **Features**: 16 clinical variables (Age, Sex, Chest Pain type, Resting Blood Pressure, Cholesterol, etc.)
*   **Source**: [UCI Machine Learning Repository - Heart Disease](https://archive.ics.uci.edu/dataset/45/heart+disease)

## ⚖️ Medical Disclaimer
This software is intended for educational and research purposes only. It is not a substitute for professional medical diagnosis, advice, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
