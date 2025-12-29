from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib
import os

app = Flask(__name__)
CORS(app)

# Load resources
models = {
    'logistic': joblib.load('models/heart_model.pkl'),
    'decision_tree': joblib.load('models/decision_tree_model.pkl'),
    'random_forest': joblib.load('models/random_forest_model.pkl')
}
scaler = joblib.load('models/scaler.pkl')
trained_columns = joblib.load('models/columns.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        model_type = data.get('model_type', 'logistic')
        
        if model_type not in models:
            return jsonify({'success': False, 'error': 'Invalid model type'}), 400
            
        selected_model = models[model_type]
        
        # Remove metadata from prediction features
        features = {k: v for k, v in data.items() if k != 'model_type'}
        
        df = pd.DataFrame([features])
        df_encoded = pd.get_dummies(df)
        
        for col in trained_columns:
            if col not in df_encoded.columns:
                df_encoded[col] = 0
        
        df_encoded = df_encoded[trained_columns]
        scaled_data = scaler.transform(df_encoded)
        
        # Some models don't support predict_proba easily if not trained for it, 
        # but all 3 of ours do.
        probability = selected_model.predict_proba(scaled_data)[0][1]
        prediction = int(selected_model.predict(scaled_data)[0])
        
        return jsonify({
            'success': True,
            'prediction': prediction,
            'probability': float(probability),
            'model_used': model_type
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400

if __name__ == '__main__':
    app.run(port=5000, debug=True)
