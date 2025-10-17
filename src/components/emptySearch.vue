<template>
    <div class="container">
        <div class="contenido">
            <h1>Uh-oh!</h1>
            <p>You look lost on your journey!</p>
            <baseBtn class="goBack" text="Go Back Home" to="/"></baseBtn>
        </div>
    </div>
</template>
<script setup>
import baseBtn from './baseBtn.vue';
</script>
<style scoped>
.goBack {
    margin-top: 20px;
    width: 155px;
}
</style>