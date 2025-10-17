<template>
    <div class="container-footer">
        <div class="contenido-footer">
            <BaseBtn :color="selected === 'all' ? 'var(--vt-c-red-soft)' : 'var(--vt-c-black-mute)'" text="All"
                icon="fa-solid fa-list" @click="$emit('show-all')" title="Lista de pokémones" />
            <BaseBtn :color="selected === 'favorites' ? 'var(--vt-c-red-soft)' : 'var(--vt-c-black-mute)'"
                text="Favorites" icon="fa-solid fa-star" @click="$emit('show-favorites')" title="Pokémones favoritos" />
        </div>

    </div>
</template>

<script setup>
import BaseBtn from './baseBtn.vue';
defineProps({
    selected: {
        type: String,
        default: 'all'
    }
});
</script>

<style scoped>
.container-footer {
    position: fixed;
    bottom: 0;
    height: 80px;
    width: 100%;
    z-index: 2;
    background: var(--vt-c-white);
    align-content: center;
    box-shadow: 0px -4px 6px rgba(0, 0, 0, 0.1);
    left: 0;
    display: flex;
    justify-content: center;
    align-items: center;
}

.contenido-footer {
    width: 81%;
    display: flex;
    gap: 20px;
}
</style>