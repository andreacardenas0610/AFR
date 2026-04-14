import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', // Asegúrate de que termine en /api
  headers: {
    'Content-Type': 'application/json'
  }
});

// Cambia las rutas para que coincidan EXACTAMENTE con tu servidor
export const registerUser = (data) => api.post('/register', data); // No /auth/register
export const loginUser = (data) => api.post('/login', data);       // No /auth/login

export default api;