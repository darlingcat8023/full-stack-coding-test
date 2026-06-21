<script setup lang="ts">
import type { UserDetails } from '@/models';
import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const user = ref<UserDetails>();
const error = ref<string>();

onMounted(async () => {
  try {
    // Get user ID from route params
    const userId = route.params.userId;
    // Load data 
    const response: AxiosResponse = await axios.get(`http://localhost:3000/user/${userId}`);
    user.value = response.data;
  } catch (e: any) {
    error.value = e.response?.data?.message || 'Failed to load user';
    console.error('Failed to fetch user details:', e);
  }
})

</script>

<template>
  <main>
    <button @click="$router.back()">← Back</button>

    <!-- Error message -->
    <p v-if="error">{{ error }}</p>

    <!-- User details -->
    <div v-if="user" class="card">
      <h1>{{ user.first_name }} {{ user.last_name }}</h1>
      <p class="id">{{ user.id }}</p>
      <p>{{ user.email }}</p>

      <div class="divider" />

      <p class="label">Favourites</p>
      <ul>
        <li v-for="item in user.favourites" :key="item">{{ item }}</li>
      </ul>
    </div>
  </main>
</template>

<style scoped>

button {
  margin-bottom: 1.5rem;
}

.card {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 1.5rem;
}

h1 {
  margin: 0 0 4px;
}

.id {
  font-size: 13px;
  color: var(--color-text-muted, #888);
  font-family: monospace;
}

.divider {
  border-top: 1px solid var(--color-border);
  margin: 1rem 0;
}

.label {
  font-weight: 500;
  margin-bottom: 8px;
}

ul {
  padding-left: 1.25rem;
  margin: 0;
}

li {
  margin-bottom: 4px;
}
</style>