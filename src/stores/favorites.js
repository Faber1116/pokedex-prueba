import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', {
    state: () => ({
        favorites: []
    }),
    actions: {
        toggleFavorite(pokemonName) {
            if (this.favorites.includes(pokemonName)) {
                this.favorites = this.favorites.filter(name => name !== pokemonName)
            } else {
                this.favorites.push(pokemonName)
            }
        },
        isFavorite(pokemonName) {
            return this.favorites.includes(pokemonName)
        }
    }
})