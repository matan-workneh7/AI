import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    model_type: 'logistic',
    age: 50,
    sex: 'Male',
    dataset: 'Cleveland',
    cp: 'asymptomatic',
    trestbps: 130,
    chol: 250,
    fbs: false,
    restecg: 'normal',
    thalch: 150,
    exang: false,
    oldpeak: 1.0,
    slope: 'flat',
    ca: 0,
    thal: 'normal'
  })

  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? parseFloat(value) : value)
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })
      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to connect to API. Make sure backend is running!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Heart Vision AI</h1>
      <p className="subtitle">Clinical-grade Heart Disease Prediction Engine</p>

      <form className="prediction-form" onSubmit={handleSubmit}>
        <div className="form-group" style={{ gridColumn: '1 / -1', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1rem' }}>
          <label style={{ color: 'var(--accent)', fontWeight: 'bold' }}>Intelligence Engine (Select Model)</label>
          <select
            name="model_type"
            value={formData.model_type}
            onChange={handleChange}
            className="model-selector"
          >
            <option value="logistic">Logistic Regression (90% Acc)</option>
            <option value="random_forest">Random Forest (87% Acc)</option>
            <option value="decision_tree">Decision Tree (79% Acc)</option>
          </select>
        </div>

        <div className="form-group">
          <label>Age</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select name="sex" value={formData.sex} onChange={handleChange}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="form-group">
          <label>Dataset Origin</label>
          <select name="dataset" value={formData.dataset} onChange={handleChange}>
            <option value="Cleveland">Cleveland</option>
            <option value="Hungary">Hungary</option>
            <option value="VA Long Beach">VA Long Beach</option>
          </select>
        </div>

        <div className="form-group">
          <label>Chest Pain Type</label>
          <select name="cp" value={formData.cp} onChange={handleChange}>
            <option value="typical angina">Typical Angina</option>
            <option value="atypical angina">Atypical Angina</option>
            <option value="non-anginal">Non-anginal</option>
            <option value="asymptomatic">Asymptomatic</option>
          </select>
        </div>

        <div className="form-group">
          <label>Resting BP (mmHg)</label>
          <input type="number" name="trestbps" value={formData.trestbps} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Cholesterol (mg/dl)</label>
          <input type="number" name="chol" value={formData.chol} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Fasting Blood Sugar &gt; 120</label>
          <select name="fbs" value={formData.fbs} onChange={handleChange}>
            <option value={true}>True</option>
            <option value={false}>False</option>
          </select>
        </div>

        <div className="form-group">
          <label>Rest ECG</label>
          <select name="restecg" value={formData.restecg} onChange={handleChange}>
            <option value="normal">Normal</option>
            <option value="st-t abnormality">ST-T Abnormality</option>
            <option value="lv hypertrophy">LV Hypertrophy</option>
          </select>
        </div>

        <div className="form-group">
          <label>Max Heart Rate</label>
          <input type="number" name="thalch" value={formData.thalch} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Exercise Induced Angina</label>
          <select name="exang" value={formData.exang} onChange={handleChange}>
            <option value={true}>Yes</option>
            <option value={false}>No</option>
          </select>
        </div>

        <div className="form-group">
          <label>ST Depression (Peak)</label>
          <input type="number" step="0.1" name="oldpeak" value={formData.oldpeak} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Slope of ST</label>
          <select name="slope" value={formData.slope} onChange={handleChange}>
            <option value="upsloping">Upsloping</option>
            <option value="flat">Flat</option>
            <option value="downsloping">Downsloping</option>
          </select>
        </div>

        <div className="form-group">
          <label>Major Vessels (0-3)</label>
          <input type="number" name="ca" min="0" max="3" value={formData.ca} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Thalassemia</label>
          <select name="thal" value={formData.thal} onChange={handleChange}>
            <option value="normal">Normal</option>
            <option value="fixed defect">Fixed Defect</option>
            <option value="reversable defect">Reversable Defect</option>
          </select>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Analyzing Data...' : 'Generate Health Risk Report'}
        </button>
      </form>

      {result && (
        <div className={`result-card ${result.prediction === 1 ? 'result-positive' : 'result-negative'}`}>
          <h2>{result.prediction === 1 ? 'Heart Disease Signal Detected' : 'No Significant Risk Detected'}</h2>
          <p>Model Confidence: {(result.probability * 100).toFixed(1)}%</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--accent)' }}>Engine: {result.model_used.replace('_', ' ').toUpperCase()}</p>
          <div className="probability-bar">
            <div
              className="probability-fill"
              style={{
                width: `${result.probability * 100}%`,
                backgroundColor: result.prediction === 1 ? 'var(--danger)' : 'var(--success)'
              }}
            ></div>
          </div>
          <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>
            Disclaimer: This is an AI prediction based on the UCI dataset. Consult a physician for medical advice.
          </p>
        </div>
      )}
    </div>
  )
}

export default App
