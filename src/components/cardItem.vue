<template>
    <div class="card">
        <div class="card-body">
            <span class="pokemon-name">{{ toTitleCase(text) || text }}</span>
            <img v-if="!favoritesStore.isFavorite(text)" title="Marcar como favorito" class="star"
                src="../assets/img/starGray.png" alt="star" @click.stop="favoritesStore.toggleFavorite(text)" />
            <img v-else title="Desmarcar como favorito" class="star" src="../assets/img/favorite.png" alt="star"
                @click.stop="favoritesStore.toggleFavorite(text)" />
        </div>
    </div>
</template>

<script setup>
import { useFavoritesStore } from '@/stores/favorites'
const favoritesStore = useFavoritesStore()
defineProps({
    text: {
        type: String,
        required: true
    },
    favorite: {
        type: Boolean,
        default: false
    }
})

function toTitleCase(str) {
    return str
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
}

</script>

<style scoped>
.card {
    width: 100%;
    height: 60px;
    background-color: var(--vt-c-white);
    border-radius: 4px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    /* Centra verticalmente */
    margin-bottom: 12px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.card:hover {
    box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1);
}

.card-body {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.pokemon-name {
    font-size: 22px;
    font-weight: 500;
    color: var(--vt-c-black);
}

.star {
    width: 28px;
    height: 28px;
}

.star:hover {
    transform: scale(1.1);
}
</style>
