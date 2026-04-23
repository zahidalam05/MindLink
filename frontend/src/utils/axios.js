import axios from 'axios';

// Create axios instance with baseURL from environment variable
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
});

export default axiosInstance;
