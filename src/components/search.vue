<template>
    <div class="search-box">
        <input :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" placeholder="Search" />
        <span class="search-icon">
            <i class="fa-solid fa-search"></i>
        </span>
    </div>
</template>

<script setup>
defineProps(['modelValue']);
</script>

<style scoped>
.search-box {
    position: relative;
    width: 100%;
    margin-bottom: 40px;
}

.search-box input {
    position: relative;
    width: 100%;
    height: 48px;
    padding-left: 40px;
    border: none;
    border-radius: 5px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    font-size: 16px;
    outline: none;
}

.search-box i {
    position: absolute;
    top: 50%;
    left: 14px;
    transform: translateY(-50%);
    color: var(--vt-c-white-mute);
    font-size: 18px;
}

.search-icon {
    position: absolute;
    top: 50%;
    left: 14px;
    transform: translateY(-50%);
    color: var(--vt-c-white-mute);
    font-size: 18px;
}
</style>
