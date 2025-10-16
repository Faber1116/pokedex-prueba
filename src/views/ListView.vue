<template>
    <div class="container">
        <div class="contenido">
            <search v-model="searchText"></search>
            <cardItem class="card" v-for="pokemon in filteredPokemons" :key="pokemon.name" :text="pokemon.name"
                @click="openModal(pokemon)" />
            <emptySearch v-if="filteredPokemons.length === 0" @click="goToHome"></emptySearch>
            <listaFooter v-if="filteredPokemons.length > 0" :selected="selectedFooter" @show-all="showAll"
                @show-favorites="showFavorites" />
            <BaseModal :show="showModal" @close="showModal = false">
                <div class="pokemon-modal">
                    <div class="modal-header">
                        <button class="close-btn" @click="showModal = false">×</button>
                    </div>
                    <div class="pokemon-img-container">
                        <img class="sky-bg" src="../assets/img/sky.png" alt="background" v-if="selectedPokemon" />
                        <img class="pokemon-img"
                            :src="selectedPokemon?.sprites?.other?.['official-artwork']?.front_default" alt="pokemon"
                            v-if="selectedPokemon" />
                    </div>
                    <div class="modal-info">
                        <div class="info-row"><b>Name:</b> {{ selectedPokemon?.name ?
                            selectedPokemon.name.charAt(0).toUpperCase() + selectedPokemon.name.slice(1) : '' }}</div>
                        <div class="info-row"><b>Weight:</b> {{ selectedPokemon?.weight }}</div>
                        <div class="info-row"><b>Height:</b> {{ selectedPokemon?.height }}</div>
                        <div class="info-row">
                            <b>Types:</b>
                            <span v-if="selectedPokemon?.types">
                                {{selectedPokemon.types.map(t => t.type.name.charAt(0).toUpperCase() +
                                    t.type.name.slice(1)).join(', ')}}
                            </span>
                        </div>
                    </div>
                    <div class="modal-actions">
                        <button class="share-btn">Share to my friends</button>
                        <button class="fav-btn">
                            <img v-if="!favoritesStore.isFavorite(text)" title="Marcar como favorito" class="star"
                                src="../assets/img/starGray.png" alt="star"
                                @click="favoritesStore.toggleFavorite(text)" />
                            <img v-else title="Desmarcar como favorito" class="star" src="../assets/img/favorite.png"
                                alt="star" @click="favoritesStore.toggleFavorite(text)" />
                        </button>
                    </div>
                </div>
            </BaseModal>
        </div>
    </div>
</template>

<script setup>
import cardItem from '@/components/cardItem.vue';
import listaFooter from '@/components/listFooter.vue';
import emptySearch from '@/components/emptySearch.vue';
import search from '@/components/search.vue';
import { onMounted, ref, watch } from 'vue';
import router from '@/router'
import { useFavoritesStore } from '@/stores/favorites'
import BaseModal from '@/components/modal.vue';


const pokemons = ref([])
const searchText = ref('');
const filteredPokemons = ref([])
const favoritesStore = useFavoritesStore()

const selectedFooter = ref('all');
const showModal = ref(false);
const selectedPokemon = ref(null);

onMounted(() => {
    fetchPokemons();
});
watch(searchText, () => {
    filterPokemons();
});
const fetchPokemons = async () => {
    try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
        const data = await response.json();
        pokemons.value = data.results;
        filteredPokemons.value = pokemons.value;
    } catch (error) {
        console.error('Error fetching Pokémons:', error);
    }
};

const filterPokemons = () => {
    let baseList = pokemons.value;
    if (selectedFooter.value === 'favorites') {
        baseList = baseList.filter(pokemon =>
            favoritesStore.isFavorite(pokemon.name)
        );
    }
    filteredPokemons.value = baseList.filter(pokemon =>
        pokemon.name.toLowerCase().includes(searchText.value.toLowerCase())
    );
};

const goToHome = () => {
    router.replace('/');
}

const showAll = () => {
    selectedFooter.value = 'all';
    filterPokemons();
}

const showFavorites = () => {
    selectedFooter.value = 'favorites';
    filterPokemons();
}
const openModal = (pokemon) => {
    fetchPokemonInfo(pokemon);
};
const fetchPokemonInfo = async (pokemon) => {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.name}`);
        const data = await response.json();
        selectedPokemon.value = data;
        console.log(data)
        showModal.value = true;

    } catch (error) {
        console.error('Error fetching Pokémon info:', error);
    }
};
</script>


<style scoped>
.contenido {
    padding-bottom: 80px;
}

.pokemon-modal {
    background: --vt-c-white;
    border-radius: 12px;
    padding: 0 0 24px 0;
    min-width: 320px;
    max-width: 340px;
    margin: 0 auto;
    position: relative;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
}

.modal-header {
    display: flex;
    justify-content: flex-end;
    padding: 12px 16px 0 0;
}

.close-btn {
    background: --vt-c-white;
    border: none;
    border-radius: 50%;
    font-size: 2rem;
    cursor: pointer;
    color: #888;
    z-index: 2;
}

.pokemon-img {
    width: 100%;
    max-width: 220px;
    display: block;
    margin: 0 auto;
    /* background: #eaf6ff; */
    border-radius: 8px;
    background: transparent;
}

.modal-info {
    padding: 16px 24px 0 24px;
    text-align: left;
}

.info-row {
    border-bottom: 1px solid #eee;
    padding: 8px 0;
    font-size: 1rem;
}

.modal-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px 24px 0 24px;
}

.share-btn {
    background: #e74c3c;
    color: #fff;
    border: none;
    border-radius: 24px;
    padding: 10px 24px;
    font-size: 1rem;
    cursor: pointer;
    font-weight: bold;
}

.fav-btn {
    background: none;
    border: none;
    cursor: pointer;
    margin-left: 12px;
    padding: 0;
}

.fav-btn img {
    width: 32px;
    height: 32px;
}

.pokemon-img-container {
    position: relative;
    width: 100%;
    height: 180px;
    margin-bottom: 12px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
}

.sky-bg {
    position: absolute;
    top: -51px;
    left: 50%;
    width: 100%;
    max-width: 340px;
    transform: translateX(-50%);
    z-index: 1;
    height: 250px;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
    object-fit: cover;
}

.pokemon-img {
    position: relative;
    z-index: 2;
    width: 160px;
    height: auto;
    object-fit: contain;
}
</style>
