import axios from 'axios';

const api = axios.create({
    baseURL: 'https://pokeapi.co/api/v2',
});

export const getPokemons = async (limit) => {
    const url = limit
        ? `https://pokeapi.co/api/v2/pokemon?limit=${limit}`
        : 'https://pokeapi.co/api/v2/pokemon';
    const res = await fetch(url);
    if (!res.ok) throw new Error('Error fetching Pokémons');
    const data = await res.json();
    return data.results;
}

export const getPokemonByName = async (name) => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!res.ok) throw new Error('Error fetching Pokémon info');
    return await res.json();
}

export default api;
