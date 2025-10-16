<template>
  <RouterView class="container" />
</template>
<script setup>
import { RouterView } from 'vue-router'
</script>



<style scoped>
.container {
  display: flex;
  min-height: 100vh;
  min-width: 100vw;
  background-color: var(--vt-c-white-mute);
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  margin: 0 auto;
  text-align: center;
}
</style>