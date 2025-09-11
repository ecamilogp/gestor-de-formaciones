<script setup lang="ts">
import { ref, computed, onMounted, onBeforeMount } from 'vue'
import { useRoute } from 'vue-router'
import { useTeamStore } from '@/stores/teamStore'
import { usePlayerStore } from '@/stores/playerStore'
import Navar from '@/components/Navar.vue'
import ModalPlayer from './ModalPlayer.vue'
import type { CreatePlayer } from '@/interfaces/playerInterface'
import FormDeletePlayer from './FormDeletePlayer.vue'

const route = useRoute()
const teamStore = useTeamStore()
const playerStore = usePlayerStore()

const teamId = Number(route.params.id)
const teamName = computed(() => route.params.team as string)

const team = computed(() => teamStore.team.find((t) => t.id === teamId))

const logo = computed(() => team.value?.logo || '')
const color = computed(() => team.value?.color || '#0D1117')

const isModalOpen = ref(false)
const deleteModal = ref(false)

const updatePlayer = ref<CreatePlayer | undefined>(undefined)
const teamPlayers = computed(() => playerStore.getPlayersByTeam(teamId))

function openModal(player?: CreatePlayer) {
  isModalOpen.value = true
  updatePlayer.value = player
}

const openDeleteModal = (player: CreatePlayer) => {
  playerStore.setCurrentPlayer(player)
  deleteModal.value = true
}

function closeModal() {
  isModalOpen.value = false
  updatePlayer.value = undefined
}

function closeDeleteModal() {
  deleteModal.value = false
}

async function savePlayer(player: CreatePlayer) {
  try {
    if (updatePlayer.value) {
      playerStore.updatePlayer(player)
    } else {
      playerStore.addPlayer({ ...player, teamId })
    }
    closeModal()
  } catch (error) {
    console.log(error)
  }
}

function deletePlayer(id: number) {
  playerStore.deletePlayer(id)
}

onBeforeMount(() => {
  teamStore.recoverTeam()
  playerStore.recoverPlayer()
})
</script>

<template>
  <Navar />

  <div class="flex w-full mt-4">
    <!-- Tabla izquierda  -->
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
              <img :src="logo" alt="logo de equipo" class="h-[510px] w-full object-contain" />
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
              <q-btn
                class="mr-3"
                color="blue"
                icon="edit"
                size="sm"
                round
                dense
                title="Editar"
                @click="openModal(player)"
              />
              <q-btn
                color="negative"
                icon="delete"
                size="sm"
                round
                dense
                @click="openDeleteModal(player)"
                title="Eliminar"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="w-full flex justify-center">
    <q-btn
      color="positive"
      icon="add"
      size="sm"
      @click="openModal()"
      label="añadir jugador"
      class="mt-5"
    />
  </div>

  <ModalPlayer
    v-if="isModalOpen"
    v-model="isModalOpen"
    :team-id="teamId"
    :update-player="updatePlayer"
    @confirm="savePlayer($event)"
    @cancel="closeModal"
  />

  <FormDeletePlayer
    v-if="deleteModal"
    @confirm="deletePlayer(playerStore.currentPlayer.id)"
    @cancel="closeDeleteModal"
  />
</template>
