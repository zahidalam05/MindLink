import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../utils/axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AuthCard from '../components/AuthCard';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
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
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'That email doesn’t look right';
    
    if (!formData.password) newErrors.password = 'Password is required';
    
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
      const response = await axios.post('/api/auth/login', formData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Something went wrong, please try again');
    } finally {
      setLoading(false);
    }
  };

   return (
     <div className="auth-page-wrapper">
       <Navbar />
       <main className="auth-main">
         <AuthCard title="Welcome Back" subtitle="We’re glad you’re here">
           <form onSubmit={handleSubmit}>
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
               placeholder="Enter your password"
               value={formData.password}
               onChange={handleChange}
               error={errors.password}
             />
 
             {serverError && <p className="server-error">{serverError}</p>}
 
             <PrimaryButton type="submit" loading={loading}>
               Login
             </PrimaryButton>
 
             <p className="auth-footer">
               Don’t have an account? <Link to="/register">Register</Link>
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

export default Login;
