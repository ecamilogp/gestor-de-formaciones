<script setup lang="ts">
import Menubar from 'primevue/menubar'
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="card">
    <Menubar class="p-menubar shadow-lg">
      <template #start>
        <div class="flex items-center">
          <router-link to="/" class="scale-150">
            <img
              src="../assets/images/red-wolf.webp"
              alt="Logo"
              class="h-14 w-14 rounded-full shadow-md"
            />
          </router-link>
          <router-link to="/" class="text-2xl font-bold text-white ml-4">
            Gestor de Formaciones
          </router-link>
        </div>
      </template>

      <template #end>
        <div class="flex space-x-8 ml-auto">
          <router-link
            to="/create-team"
            class="menu-item text-white hover:text-black font-semibold"
            :class="{
              'border-b-2 border-white': $route.path === '/create-team',
            }"
          >
            Crear Equipo
          </router-link>
          <router-link
            to="/Create-players"
            class="menu-item text-white font-semibold hover:text-black"
            :class="{
              'border-b-2 border-white': $route.path === '/Create-players',
            }"
          >
            Añadir jugadores
          </router-link>
          <router-link
            to="/Team-formations"
            class="menu-item text-white font-semibold hover:text-black"
            :class="{
              'border-b-2 border-white': $route.path === '/Team-formations',
            }"
          >
            Formaciones
          </router-link>
        </div>
      </template>
    </Menubar>
  </div>
</template>

<style scoped>
.p-menubar {
  background: linear-gradient(to right, #000000, black, #f2b71d);
  padding: 1rem 2rem;
  color: white;
  width: 100%;
}

.p-menubar a {
  color: white;
  font-weight: bold;
  transition:
    color 0.3s ease,
    transform 0.3s ease;
}

.p-menubar a:hover {
  transform: scale(1.05);
}

.menu-item {
  font-size: 1rem;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  transition:
    background-color 0.3s ease,
    transform 0.3s ease;
}

.menu-item:hover {
  background: #f2b61d37;
  transform: scale(1.05);
}

.space-x-8 {
  display: flex;
  gap: 2rem;
}
</style>
