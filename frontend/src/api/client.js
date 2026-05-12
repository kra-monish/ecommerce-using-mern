import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mh_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const mediaUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  return `${(import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '')}${url}`;
};
