import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const InputField = ({ label, type = 'text', placeholder, value, onChange, name, error }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="input-group">
      <label className="input-label">{label}</label>
      <div className="input-wrapper">
        <input
          type={inputType}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`input-field ${error ? 'input-error' : ''} ${isPassword ? 'with-icon' : ''}`}
        />
        {isPassword && (
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex="-1"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {error && <p className="error-message">{error}</p>}

      <style jsx>{`
        .input-group {
          margin-bottom: 1.25rem;
          display: flex;
          flex-direction: column;
        }
        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-label {
          font-size: 0.9rem;
          font-weight: 500;
          color: #374151;
          margin-bottom: 0.5rem;
          padding-left: 0.2rem;
        }
        .input-field {
          width: 100%;
          padding: 0.8rem 1rem;
          border-radius: 12px;
          border: 1.5px solid #e5e7eb;
          background: #fff;
          font-size: 1rem;
          transition: all 0.2s ease;
          outline: none;
          color: #1f2937;
        }
        .input-field.with-icon {
          padding-right: 3rem;
        }
        .input-field:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
        }
        .input-error {
          border-color: #fca5a5;
        }
        .input-error:focus {
          border-color: #ef4444;
          box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
        }
        .toggle-password {
          position: absolute;
          right: 1rem;
          background: none;
          border: none;
          color: #6b7280;
          cursor: pointer;
          display: flex;
          padding: 0;
          transition: color 0.2s;
        }
        .toggle-password:hover {
          color: #4f46e5;
        }
        .error-message {
          font-size: 0.85rem;
          color: #ef4444;
          margin-top: 0.4rem;
          padding-left: 0.2rem;
        }
      `}</style>
    </div>
  );
};

export default InputField;
