import axios from 'axios';

// Vite'de .env değişkenlerine import.meta.env ile erişilir
const api = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'en-US', // Fetch descriptions in English
  }
});

export default api;