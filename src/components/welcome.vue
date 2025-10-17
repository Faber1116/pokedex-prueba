<template>
  <Pikachu />
  <h1 class="title">Welcome to Pokédex</h1>
  <p class="description">
    The digital encyclopedia created by Professor Oak is an invaluable tool
    to Trainers in the Pokémon world.
  </p>
  <div class="start">
    <BaseBtn @click="goToLoader" class="startBtn" text="Get started" color="var(--vt-c-red-soft)" />
  </div>
</template>

<script setup>
import Pikachu from './pikachu.vue'
import BaseBtn from './baseBtn.vue'
import router from '@/router'

const goToLoader = () => {
  router.push('/loader');
}
</script>

<style scoped>
/* .bienvenida {
  width: 375px;
  height: 812px;
  background-color: var(--vt-c-white);
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  margin: 0 auto;
  border: 1px solid #ccc;
} */
.title {
  margin-top: 130px;
}

.description {
  margin-top: 20px;
}


p {
  width: 315px;
  height: 82px;
  justify-self: center;
}

.start {
  justify-self: center;
  margin-top: 60px;
}

.startBtn {
  width: 131px;
}
</style>
