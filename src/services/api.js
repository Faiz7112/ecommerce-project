import axios from 'axios';

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_REACT_APP_API_URL || 'https://ecomm-backend-latest-syi6.onrender.com',
  headers: {
    'Content-Type': 'application/json'
  }
});