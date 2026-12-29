import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: (import.meta.env.VITE_API_BASE_URL || 'https://creatoros-1lfx.onrender.com').replace(/\/+$/, ''),
  withCredentials: true,
});

export default axiosInstance;
