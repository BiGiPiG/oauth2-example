<script setup>
function loginWithGoogle() {
  window.location.href = "http://localhost:9001/oauth2/authorization/google";
}

</script>

<template>
  <div class="login-container">
    <button @click="loginWithGoogle" class="login-button">
      Login with Google
    </button>
  </div>
</template>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}

.login-button {
  display: inline-block;
  padding: 0.75rem 2rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(120deg, #4f46e5, #7c3aed);
  border: none;
  border-radius: 0.75rem;
  text-decoration: none;
  text-align: center;
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
  transition: all 0.25s ease;
  cursor: pointer;
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(79, 70, 229, 0.4);
  background: linear-gradient(120deg, #4338ca, #6d28d9);
}

.login-button:active {
  transform: translateY(0);
  box-shadow: 0 3px 8px rgba(79, 70, 229, 0.3);
}
</style>