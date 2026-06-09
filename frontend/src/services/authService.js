import axios from 'axios';

// Puerto donde se ejecuta el backend de Node.js.
const API_URL = 'http://localhost:5005/api/auth'; 

const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      email,
      password,
    });

    // Si llega un token, se guarda en localStorage para mantener la sesión.
    if (response.data.token) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }

    return response.data;
  } catch (error) {
    // Si ocurre un error, se devuelve el mensaje recibido.
    throw error.response ? error.response.data : error.message;
  }
};

const logout = () => {
  localStorage.removeItem('user');
};

const authService = {
  login,
  logout
};

export default authService;
