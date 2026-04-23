import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../utils/axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AuthCard from '../components/AuthCard';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/profile');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
    setServerError('');
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Full Name is required';
    
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'That email doesn’t look right';
    
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords don’t match';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await axios.post('/api/auth/register', formData);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Something went wrong, please try again');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <AuthCard title="Account Created!" subtitle="It starts with a small step">
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <p style={{ color: '#059669', fontWeight: '500' }}>Your account has been created successfully. Redirecting you to login...</p>
        </div>
      </AuthCard>
    );
  }

   return (
     <div className="auth-page-wrapper">
       <Navbar />
       <main className="auth-main">
         <AuthCard title="Create Account" subtitle="It starts with a small step">
           <form onSubmit={handleSubmit}>
             <InputField
               label="Full Name"
               name="fullName"
               placeholder="Enter your full name"
               value={formData.fullName}
               onChange={handleChange}
               error={errors.fullName}
             />
             <InputField
               label="Email"
               name="email"
               type="email"
               placeholder="Enter your email"
               value={formData.email}
               onChange={handleChange}
               error={errors.email}
             />
             <InputField
               label="Password"
               name="password"
               type="password"
               placeholder="Create a password"
               value={formData.password}
               onChange={handleChange}
               error={errors.password}
             />
             <InputField
               label="Confirm Password"
               name="confirmPassword"
               type="password"
               placeholder="Confirm your password"
               value={formData.confirmPassword}
               onChange={handleChange}
               error={errors.confirmPassword}
             />
 
             {serverError && <p className="server-error">{serverError}</p>}
 
             <PrimaryButton type="submit" loading={loading}>
               Create Account
             </PrimaryButton>
 
             <p className="auth-footer">
               Already have an account? <Link to="/login">Login</Link>
             </p>
           </form>
         </AuthCard>
       </main>
       <Footer />
 
       <style jsx>{`
         .auth-page-wrapper {
           min-height: 100vh;
           display: flex;
           flex-direction: column;
           background: radial-gradient(circle at top right, rgba(99, 102, 241, 0.05), transparent 40%),
                       radial-gradient(circle at bottom left, rgba(168, 85, 247, 0.05), transparent 40%);
         }
         .auth-main {
           flex: 1;
           display: flex;
           align-items: center;
           justify-content: center;
           padding: 4rem 1.5rem;
         }
         .server-error {
           color: #ef4444;
           font-size: 0.9rem;
           text-align: center;
           margin-bottom: 1rem;
           background: #fef2f2;
           padding: 0.6rem;
           border-radius: 8px;
         }
         .auth-footer {
           text-align: center;
           margin-top: 1.5rem;
           font-size: 0.95rem;
           color: #6b7280;
         }
         .auth-footer a {
           color: #4f46e5;
           text-decoration: none;
           font-weight: 600;
         }
         .auth-footer a:hover {
           text-decoration: underline;
         }
       `}</style>
     </div>
   );
};

export default Register;
