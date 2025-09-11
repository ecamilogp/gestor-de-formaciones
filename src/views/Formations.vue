<script setup>
import Navar from '../components/Navar.vue'
import { ref, computed, onBeforeMount, watch } from 'vue'
import { useTeamStore } from '../stores/teamStore'
import { usePlayerStore } from '../stores/playerStore'
import ModalPlayer from './ModalPlayer.vue'
import dragabole from 'vuedraggable'

const teamStore = useTeamStore()
const playerStore = usePlayerStore()

const selectedTeamId = ref()
const teamPlayers = ref([])

const selectedTeam = computed(() => teamStore.team.find((t) => t.id === selectedTeamId.value))

const isEditModalOpen = ref(false)
const playerToEdit = ref(null)
const isDeleteModalOpen = ref(false)
const playerToDelete = ref(null)

onBeforeMount(() => {
  teamStore.recoverTeam()
  playerStore.recoverPlayer()
})

watch(selectedTeamId, (newId) => {
  teamPlayers.value = newId ? playerStore.getPlayersByTeam(newId) : []
})

function openModal(player) {
  playerToEdit.value = { ...player }
  isEditModalOpen.value = true
}

function openDeleteModal(player) {
  playerToDelete.value = player
  isDeleteModalOpen.value = true
}

function handleEditConfirm(editedPlayer) {
  playerStore.updatePlayer(editedPlayer)
  isEditModalOpen.value = false
  playerToEdit.value = null
  teamPlayers.value = playerStore.getPlayersByTeam(selectedTeamId.value)
}

function handleDeleteConfirm() {
  playerStore.deletePlayer(playerToDelete.value.id)
  isDeleteModalOpen.value = false
  playerToDelete.value = null
  teamPlayers.value = playerStore.getPlayersByTeam(selectedTeamId.value)
}
</script>

<template>
  <Navar />

  <!-- Contenedor principal  de la cancha  -->
  <div class="flex flex-row w-full px-4 mt-10 gap-6">
    <div class="flex-1 relative h-[80vh] bg-lime-400 border-2 border-lime-600">
      <div
        class="absolute top-1/2 left-1/2 h-[150px] w-[150px] border-8 border-white rounded-full -translate-x-1/2 -translate-y-1/2"
      >
        <div
          class="absolute bottom-[50px] left-1/2 h-6 top-14 w-2 bg-white rounded-full -translate-x-1/2"
        ></div>
      </div>
      <div class="absolute top-1/2 left-0 h-2 w-full bg-white -translate-y-1/2"></div>
      <div
        class="absolute top-0 left-1/2 flex h-20 w-[250px] border-8 border-x-white border-b-white border-t-transparent -translate-x-1/2"
      >
        <div class="absolute -top-2 left-[30%] h-7 w-5 bg-white z-10"></div>
      </div>
      <div
        class="absolute bottom-0 left-1/2 flex h-20 w-[250px] border-8 border-x-white border-b-white border-t-transparent -translate-x-1/2 rotate-90"
      >
        <div class="absolute -top-2 left-[30%] h-7 w-5 bg-white z-10"></div>
      </div>
    </div>

    <!-- Tabla de equipos o jugadores (derecha) -->
    <div class="flex-1 flex justify-center items-start">
      <!-- Mostrar equipos si no hay equipo seleccionado -->
      <div v-if="!selectedTeamId && teamStore.team.length" class="w-full">
        <table class="w-full divide-y divide-neutral-300 shadow-2xl">
          <thead class="bg-black">
            <tr>
              <th class="px-6 py-4 font-semibold text-white uppercase tracking-wider text-center">
                Equipos disponibles
              </th>
              <th class="px-6 py-4 font-semibold text-white uppercase tracking-wider text-center">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-neutral-300 text-center">
            <tr
              v-for="equipo in teamStore.team"
              :key="equipo.id"
              class="hover:bg-stone-200 transition-colors duration-200"
            >
              <td class="px-6 py-4 font-semibold">{{ equipo.name }}</td>
              <td class="px-6 py-4">
                <q-btn
                  color="grey"
                  icon="person"
                  size="sm"
                  label="ver lista de jugadores"
                  @click="selectedTeamId = equipo.id"
                  title="Ver Jugadores"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="w-full">
        <div class="flex flex-col items-center">
          <div class="flex items-center gap-3 mb-4">
            <q-icon name="sports_soccer" color="blue-8" size="32px" />
            <h2 class="text-2xl font-bold text-blue-900 drop-shadow">
              {{ selectedTeam?.name || 'Lista de jugadores' }}
            </h2>
          </div>
          <table class="w-11/12 rounded-xl overflow-hidden shadow-2xl text-base bg-white">
            <thead>
              <tr class="bg-gradient-to-r from-black to-stone-400">
                <th class="text-white p-4 text-center font-semibold">Nombre</th>
                <th class="text-white p-4 text-center font-semibold">Apellido</th>
                <th class="text-white p-4 text-center font-semibold">Dorsal</th>
                <th class="text-white p-4 text-center font-semibold">Posición</th>
                <th class="text-white p-4 text-center font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="teamPlayers.length === 0">
                <td colspan="5" class="text-center py-8 text-neutral-500 bg-gray-50">
                  <q-icon name="sentiment_dissatisfied" color="grey" size="32px" />
                  <h5 class="mt-2">Este equipo aún no tiene jugadores.</h5>
                </td>
              </tr>
              <tr
                v-for="(player, idx) in teamPlayers"
                :key="player.id"
                :class="[
                  idx % 2 === 0 ? 'bg-blue-50' : 'bg-white',
                  'hover:bg-gray-200 transition-colors duration-150',
                ]"
              >
                <td class="px-4 py-4 text-center text-gray-800 font-medium">
                  {{ player.name }}
                </td>
                <td class="px-4 py-4 text-center text-gray-800 font-medium">
                  {{ player.lastName }}
                </td>
                <td class="px-4 py-4 text-center text-blue-900 font-bold">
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
          <!-- Botón para volver a equipos -->
          <div class="mt-6">
            <q-btn
              color="amber"
              label="Volver a Equipos"
              icon="arrow_back"
              @click="selectedTeamId = null"
              class="q-px-md q-py-xs text-base font-semibold shadow"
            />
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal de edición de jugador -->
  <ModalPlayer
    v-if="isEditModalOpen"
    v-model="isEditModalOpen"
    :updatePlayer="playerToEdit"
    @confirm="handleEditConfirm"
    @cancel="isEditModalOpen = false"
  />

  <q-dialog v-model="isDeleteModalOpen" persistent>
    <q-card>
      <q-card-section>
        <div class="text-h6">¿Eliminar jugador?</div>
        <div>
          ¿Seguro que deseas eliminar a
          <span class="font-bold">{{ playerToDelete?.name }} {{ playerToDelete?.lastName }}</span
          >?
        </div>
      </q-card-section>
      <q-card-actions align="right">
        <q-btn flat label="Cancelar" color="primary" @click="isDeleteModalOpen = false" />
        <q-btn flat label="Eliminar" color="negative" @click="handleDeleteConfirm" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>
