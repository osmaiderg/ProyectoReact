import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // La URL de tu servidor Express
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;