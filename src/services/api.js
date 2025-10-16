import axios from 'axios';

// URL base de tu API (puedes poner aquí tu endpoint real)
const api = axios.create({
    baseURL: 'https://pokeapi.co/api/v2', // ejemplo con la API de Pokémon
});

export default api;
