<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTeamStore } from '@/stores/teamStore'
import { usePlayerStore } from '@/stores/playerStore'
import Navar from '@/components/Navar.vue'
import ModalPlayer from './ModalPlayer.vue'
import type { CreatePlayer } from '@/interfaces/playerInterface'

const route = useRoute()
const teamStore = useTeamStore()
const playerStore = usePlayerStore()

const teamId = Number(route.params.id)
const teamName = route.params.team as string

const team = teamStore.team.find((t) => t.id === teamId)

const logo = team?.logo || ''
const color = team?.color || '#0D1117'

const isModalOpen = ref(false)
const playerToEdit = ref<CreatePlayer | null>(null)

const openAddPlayerModal = () => {
  playerToEdit.value = null
  isModalOpen.value = true
}

const handleConfirm = (player: CreatePlayer) => {
  playerStore.addPlayer({ ...player, teamId })
  isModalOpen.value = false
}

// Computed para obtener jugadores del equipo
const teamPlayers = computed(() => playerStore.getPlayersByTeam(teamId))

onMounted(() => {
  playerStore.recoverPlayer()
})
</script>

<template>
  <Navar />

  <div class="flex w-full mt-4">
    <!-- Tabla izquierda (logo) -->
    <div class="w-1/2 flex justify-center">
      <table class="w-11/12 divide-y divide-gray-300 shadow-2xl">
        <thead :style="{ backgroundColor: color }">
          <tr>
            <th class="text-white p-4">{{ teamName }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-5 flex justify-center bg-zinc-300">
              <img :src="logo" alt="logo de equipo" class="h-[450px] w-full object-contain" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- tabla de la derecha -->
    <div class="w-1/2 flex justify-center items-start">
      <table class="w-11/12 divide-y divide-gray-200 shadow-2xl text-sm">
        <thead :style="{ backgroundColor: color }">
          <tr>
            <th class="text-white p-4 text-center">Nombre</th>
            <th class="text-white p-4 text-center">Apellido</th>
            <th class="text-white p-4 text-center">Dorsal</th>
            <th class="text-white p-4 text-center">Posición</th>
            <th class="text-white p-4 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-neutral-400">
          <tr v-if="teamPlayers.length === 0">
            <td colspan="5" class="text-center py-6 text-neutral-500">
              <h5>Este equipo aún no tiene jugadores.</h5>
            </td>
          </tr>
          <tr
            v-for="player in teamPlayers"
            :key="player.id"
            class="hover:bg-neutral-200 transition-colors duration-150"
          >
            <td class="px-4 py-4 text-center text-gray-800 font-medium">
              {{ player.name }}
            </td>
            <td class="px-4 py-4 text-center text-gray-800 font-medium">
              {{ player.lastName }}
            </td>
            <td class="px-4 py-4 text-center text-gray-700">
              {{ player.number }}
            </td>
            <td class="px-4 py-4 text-center text-gray-700">
              {{ player.position }}
            </td>
            <td class="px-4 py-4 text-center space-x-2">
              <button class="text-blue-600 hover:text-blue-800 font-medium">Editar</button>
              <button class="text-red-600 hover:text-red-800 font-medium">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Botón -->
  <div class="w-full flex justify-center">
    <q-btn
      color="positive"
      icon="add"
      size="sm"
      @click="openAddPlayerModal"
      label="añadir jugador"
      class="mt-5"
    />
  </div>

  <!-- Modal -->
  <ModalPlayer
    v-model="isModalOpen"
    :team-id="teamId"
    @confirm="handleConfirm"
    @cancel="isModalOpen = false"
  />
</template>
