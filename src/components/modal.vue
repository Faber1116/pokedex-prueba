<template>
    <div v-if="show" class="modal-overlay" @click.self="$emit('close')">
        <div class="modal-content">
            <slot />
        </div>
    </div>
</template>

<script setup>
defineProps({ show: Boolean });
defineEmits(['close']);
</script>

<style scoped>
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
}

.modal-content {
    background: white;
    border-radius: 8px;
    width: 80vw;
    max-width: none;
    margin: 0 auto;
    border-radius: 12px;
    overflow: hidden;
}
</style>