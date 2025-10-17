<template>
    <div class="container">
        <div class="contenido">
            <search v-model="searchText" title="Click para buscar"></search>
            <cardItem title="Click para ver detalle del pokémon" class="card" v-for="pokemon in filteredPokemons"
                :key="pokemon.name" :text="pokemon.name" @click="openModal(pokemon)" />
            <emptySearch v-if="filteredPokemons.length === 0" @click="goToHome"></emptySearch>
            <listaFooter v-if="filteredPokemons.length > 0" :selected="selectedFooter" @show-all="showAll"
                @show-favorites="showFavorites" />
            <BaseModal :show="showModal" @close="showModal = false">
                <div class="pokemon-modal">
                    <div class="modal-header">
                        <button title="Click aquí para cerrar" class="close-btn" @click="showModal = false"><img
                                src="../assets/img/close.png" alt=""></button>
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
                            <b>Types: </b>
                            <span v-if="selectedPokemon?.types">
                                {{selectedPokemon.types.map(t => t.type.name.charAt(0).toUpperCase() +
                                    t.type.name.slice(1)).join(', ')}}
                            </span>
                        </div>
                    </div>
                    <div class="modal-actions">
                        <baseBtn title="Click para copiar la información" class="share" color="var(--vt-c-red-soft)"
                            @click="sharePokemon" text="Share to my friends" />
                        <button class="fav-btn">
                            <img v-if="!favoritesStore.isFavorite(selectedPokemon?.name)" title="Marcar como favorito"
                                class="star" src="../assets/img/starGray.png" alt="star"
                                @click.stop="favoritesStore.toggleFavorite(selectedPokemon?.name)" />

                            <img v-else title="Desmarcar como favorito" class="star" src="../assets/img/favorite.png"
                                alt="star" @click.stop="favoritesStore.toggleFavorite(selectedPokemon?.name)" />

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
import baseBtn from '@/components/baseBtn.vue';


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

const sharePokemon = () => {
    if (!selectedPokemon.value) return

    const name = selectedPokemon.value.name.charAt(0).toUpperCase() + selectedPokemon.value.name.slice(1)
    const weight = selectedPokemon.value.weight
    const height = selectedPokemon.value.height
    const types = selectedPokemon.value.types
        .map(t => t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1))
        .join(', ')

    const textToCopy = `${name}, Weight: ${weight}, Height: ${height}, Types: ${types}`

    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            alert('✅ Información copiada al portapapeles')
        })
        .catch(err => {
            console.error('❌ Error al copiar', err)
        })
}
</script>


<style scoped>
.contenido {
    padding-bottom: 80px;
    width: 80%;
}

.pokemon-modal {
    background: --vt-c-white;
    border-radius: 12px;
    padding: 0 0 24px 0;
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
    background: transparent;

    border: none;
    cursor: pointer;
    z-index: 2;
}

.close-btn img {
    width: 26px;
    height: 26px;
}

.pokemon-img {
    display: block;
    margin: 0 auto;
    border-radius: 8px;
    background: transparent;
    position: relative;
    z-index: 2;
    width: 180px;
    height: 180px;
    object-fit: contain;
    top: -30px;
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
    /* height: 180px; */
    /* margin-bottom: 12px; */
    display: flex;
    align-items: flex-end;
    justify-content: center;
}

.sky-bg {
    position: absolute;
    top: -51px;
    left: 0;
    width: 100%;
    height: 220px;
    z-index: 1;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
    object-fit: cover;
}

.share {
    width: 195px;
}
</style>
