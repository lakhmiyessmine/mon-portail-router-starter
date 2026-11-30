import axios from 'axios';

// QUAND DÉCLARER ? Une seule fois dans un module dédié src/services/api.js
const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export default api;