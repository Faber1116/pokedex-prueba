<template>
    <div class="logo">
        <img class="bg-red" src="../assets/img/bg-red.png" alt="fondo rojo">
        <img class="pikachu" src="../assets/img/pikachu.png" alt="pikachu">
    </div>
</template>
<script setup></script>

<style scoped>
.logo {
    position: sticky;
    display: inline-block;
}

.logo img {
    display: block;

}

.bg-red {
    position: absolute;
    top: 139px;
    left: 30px;
    z-index: 1;
    border: 2px;
    width: 206px;
    height: 206px;
    border: 2px;
    justify-self: anchor-center;
}

.pikachu {
    position: relative;
    z-index: 2;
    width: 325px;
    height: 288px;
    top: 68px;
    left: 25px;
}
</style>