import React, { useState } from 'react';

const BMICalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    if (weight && height) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);
      
      if (bmiValue < 18.5) setMessage('Underweight');
      else if (bmiValue < 24.9) setMessage('Healthy Weight');
      else if (bmiValue < 29.9) setMessage('Overweight');
      else setMessage('Obese');
    }
  };

  return (
    <div className="bmi-card glass">
      <h3>BMI Calculator</h3>
      <p>A quick health indicator</p>
      
      <form onSubmit={calculateBMI}>
        <div className="input-row">
          <div className="input-subgroup">
            <label>Weight (kg)</label>
            <input 
              type="number" 
              value={weight} 
              onChange={(e) => setWeight(e.target.value)} 
              placeholder="70"
            />
          </div>
          <div className="input-subgroup">
            <label>Height (cm)</label>
            <input 
              type="number" 
              value={height} 
              onChange={(e) => setHeight(e.target.value)} 
              placeholder="175"
            />
          </div>
        </div>
        <button type="submit" className="calc-btn">Calculate Now</button>
      </form>

      {bmi && (
        <div className="bmi-result">
          <div className="result-label">YOUR BODY MASS INDEX</div>
          <div className="bmi-value">{bmi}</div>
          <div className={`bmi-badge ${message.toLowerCase().replace(' ', '-')}`}>
            {message}
          </div>
        </div>
      )}

      <style jsx>{`
        .bmi-card {
          padding: 2.5rem;
          border-radius: 32px;
          box-shadow: var(--shadow-xl);
          border: 1px solid rgba(255, 255, 255, 0.4);
        }
        h3 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        p {
          color: var(--neutral-600);
          margin-bottom: 2rem;
          font-size: 0.9rem;
        }
        .input-row {
          display: flex;
          gap: 1.25rem;
          margin-bottom: 1.5rem;
        }
        label {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--neutral-600);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        input {
          width: 100%;
          padding: 1rem;
          border-radius: 16px;
          border: 1.5px solid var(--neutral-200);
          outline: none;
          font-size: 1rem;
          background: white;
          transition: all 0.2s;
        }
        input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 4px var(--primary-light);
        }
        .calc-btn {
          width: 100%;
          padding: 1rem;
          background: var(--neutral-900);
          color: white;
          border: none;
          border-radius: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }
        .calc-btn:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }
        .bmi-result {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px dashed var(--neutral-300);
          text-align: center;
        }
        .result-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--neutral-600);
          letter-spacing: 0.1em;
          margin-bottom: 0.5rem;
        }
        .bmi-value {
          font-size: 3.5rem;
          font-weight: 800;
          color: var(--primary);
          line-height: 1;
          margin-bottom: 1rem;
        }
        .bmi-badge {
          display: inline-block;
          padding: 0.5rem 1.25rem;
          border-radius: 100px;
          font-weight: 700;
          font-size: 0.85rem;
          background: var(--primary-light);
          color: var(--primary);
        }
      `}</style>
    </div>
  );
};

export default BMICalculator;
