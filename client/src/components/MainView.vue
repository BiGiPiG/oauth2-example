<script setup>
import router from "@/router.js";

const logout = async () => {
  try {
    const response = await fetch('http://localhost:8080/api/auth/logout', {
      method: 'POST',
      credentials: 'include'
    })

    if (response.ok) {
      console.log('Logout successful on server')
    } else {
      console.warn('Server logout returned non-OK status')
    }
  } catch (error) {
    console.error('Logout request failed:', error)
  } finally {
    clearClientState()
    await router.push('/login')
  }
}

const clearClientState = () => {
  localStorage.clear()
  sessionStorage.clear()
  console.log('Cookies and storage cleared')
}
</script>

<template>
  <div class="logout-container">
    <button @click="logout" class="logout-button">
      Logout
    </button>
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