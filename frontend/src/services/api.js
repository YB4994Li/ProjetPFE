import axios from 'axios';

// 1. URL del backend.
const api = axios.create({
    baseURL: 'http://localhost:5005/api',
});

// 2. Interceptor de React.
// Antes de enviar cada petición, añade el token automáticamente.
api.interceptors.request.use((req) => {
    const token = localStorage.getItem('token'); // Token guardado en el navegador.
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default api;
