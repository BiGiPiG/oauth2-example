<script setup>
</script>

<template>
  <main class="app-container">
    <img
        alt="Vue logo"
        class="logo"
        src="./assets/logo.svg"
        width="100"
        height="100"
    />
    <RouterView />
  </main>
</template>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100vw;
  min-height: 100vh;
  padding: 1.5rem;
  margin: 0;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf9 100%);
  box-sizing: border-box;
  gap: 2rem;
}

.logo {
  opacity: 0.85;
  transition: opacity 0.2s ease;
}

.logo:hover {
  opacity: 1;
}

:global(body) {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}
</style>