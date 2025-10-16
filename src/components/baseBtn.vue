<template>
  <button :style="{ backgroundColor: color }" class="base-button" @click="$emit('click')">
    <span v-if="icon" class="btn-icon">
      <i :class="icon"></i>
    </span> {{ text }}
  </button>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: 'var(--vt-c-red-soft)'
  },
  icon: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.base-button {
  color: var(--vt-c-white);
  /* Color del texto */
  border: none;
  border-radius: 60px;
  cursor: pointer;
  font-weight: 500;
  width: 150px;
  height: 44px;
  transition: 0.3s ease;
  font-size: 18px;
  font-family: 'lato', sans-serif;
}

.base-button:focus {
  background-color: var(--vt-c-red) !important;
}

.btn-icon {
  font-size: 22px;
}
</style>
