<template>
    <div class="loader-container">
        <img src="../assets/img/pokeball.png" alt="Pokeball" class="pokeball" />
    </div>
</template>

<script setup>
import { onMounted } from 'vue'
import router from '@/router'

onMounted(() => {
    setTimeout(() => {
        router.push('/lista');
    }, 3000)
})
</script>

<style scoped>
.loader-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    /* background: radial-gradient(circle, #ff0000 0%, #b30000 80%); */
    overflow: hidden;
}

.pokeball {
    width: 106px;
    height: 106px;
    position: sticky;
    top: 353px;
    left: 135px;
    animation: spin 1.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite alternate;
    filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.7));
}

.loading-text {
    margin-top: 20px;
    color: white;
    font-size: 1.3rem;
    font-weight: bold;
    letter-spacing: 2px;
    animation: blink 1.2s steps(2, start) infinite;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

@keyframes pulse {
    0% {
        transform: scale(1);
    }

    100% {
        transform: scale(1.15);
    }
}

@keyframes blink {
    0% {
        opacity: 1;
    }

    50% {
        opacity: 0.5;
    }

    100% {
        opacity: 1;
    }
}
</style>
