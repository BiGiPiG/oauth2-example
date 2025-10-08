<script setup>

</script>

<template>
  <div class="logout-container">
    <RouterLink to="/login" class="logout-button">
      Logout
    </RouterLink>
  </div>
</template>

<style scoped>
.logout-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}

.logout-button {
  display: inline-block;
  padding: 0.75rem 2rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(120deg, #ef4444, #dc2626);
  border: none;
  border-radius: 0.75rem;
  text-decoration: none;
  text-align: center;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
  transition: all 0.25s ease;
  cursor: pointer;
}

.logout-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(239, 68, 68, 0.4);
  background: linear-gradient(120deg, #dc2626, #b91c1c);
}

.logout-button:active {
  transform: translateY(0);
  box-shadow: 0 3px 8px rgba(239, 68, 68, 0.3);
}
</style>