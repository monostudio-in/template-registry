<script setup>
import { ref } from 'vue';
const count = ref(0);
</script>

<template>
  <main class="card">
    <h1>Vue + Vite</h1>
    <p>Edit <code>src/App.vue</code> to customize your app.</p>
    <button type="button" @click="count++">Count: {{ count }}</button>
  </main>
</template>

<style scoped>
.card {
  max-width: 420px;
  margin: 15vh auto;
  padding: 28px;
  border-radius: 16px;
  background: #1e293b;
  color: #f8fafc;
  text-align: center;
  font-family: system-ui, sans-serif;
}
button {
  border: 0;
  border-radius: 10px;
  padding: 10px 18px;
  font-weight: 600;
  background: #41b883;
  color: #0f172a;
  cursor: pointer;
}
</style>
