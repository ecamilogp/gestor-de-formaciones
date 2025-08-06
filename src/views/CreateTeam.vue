<script setup lang="ts">
import Navar from '@/components/Navar.vue'
import type { CreateTeam } from '@/interfaces/teamInterface'
import { useTeamStore } from '@/stores/teamStore'
import { usePlayerStore } from '@/stores/playerStore'
import { onBeforeMount, ref } from 'vue'
import ModalTeam from './ModalTeam.vue'
import FormDeleteTeam from './FormDeleteTeam.vue'

const showModal = ref(false)
const deleteModal = ref(false)
const showImageDialog = ref(false)
const selectedImage = ref<string | undefined>(undefined)
const teamStore = useTeamStore()
const playerStore = usePlayerStore()
const updateTeam = ref<CreateTeam | undefined>(undefined)

function openModal(team?: CreateTeam) {
  showModal.value = true
  updateTeam.value = team
}

function closeModal() {
  showModal.value = false
  updateTeam.value = undefined
}

function closeDeleteModal() {
  deleteModal.value = false
}

const openDeleteModal = (team: CreateTeam) => {
  teamStore.setCurrentTeam(team)
  deleteModal.value = true
}

async function saveTeam(team: CreateTeam) {
  try {
    if (updateTeam.value) {
      teamStore.updateTeam(team)
    } else {
      teamStore.addTeam(team)
    }
    closeModal()
  } catch (error) {
    console.log(error)
  }
}

function deleteTeam(id: number) {
  teamStore.deleteTeam(id)
}

onBeforeMount(() => {
  teamStore.recoverTeam()
  playerStore.recoverPlayer()
})
</script>

<template>
  <Navar />

  <div class="mt-5 bg-gray-100 min-h-auto">
    <div class="max-w-6xl mx-auto">
      <div class="flex justify-center items-center mb-2">
        <h1 class="text-4xl font-bold text-center w-full">Lista de Equipos</h1>
      </div>

      <div v-if="teamStore.team.length" class="overflow-x-auto bg-white shadow-2xl rounded-xl">
        <table class="min-w-full divide-y divide-gray-300">
          <thead class="bg-gradient-to-r from-yellow-400 to-yellow-500">
            <tr>
              <th
                class="px-6 py-4 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider rounded-tl-xl"
              >
                Logo
              </th>
              <th
                class="px-6 py-4 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider"
              >
                Nombre
              </th>
              <th
                class="px-6 py-4 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider"
              >
                Nº Jugadores
              </th>
              <th
                class="px-6 py-4 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider rounded-tr-xl"
              >
                Acciones
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr
              v-for="equipo in teamStore.team"
              :key="equipo.id"
              class="hover:bg-stone-200 transition-colors duration-200"
            >
              <td class="px-6 py-4">
                <img
                  :src="equipo.logo"
                  alt="Logo equipo"
                  class="logo w-24 h-24 rounded-full object-cover border-2 cursor-pointer transition-transform hover:scale-110"
                  :style="{
                    boxShadow: `0 0 5px  ${equipo.color}`,
                    borderColor: equipo.color,
                  }"
                  @click="
                    {
                      ;(selectedImage = equipo.logo), (showImageDialog = true)
                    }
                  "
                />
              </td>
              <td class="px-6 py-4 text-gray-800 font-semibold">{{ equipo.name }}</td>
              <td class="px-6 py-4 text-center text-gray-700">
                {{ playerStore.getPlayersByTeam(equipo.id).length }}
              </td>
              <td class="px-6 py-4 text-center">
                <div class="flex justify-center gap-3">
                  <q-btn
                    color="blue"
                    icon="edit"
                    size="sm"
                    round
                    dense
                    @click="openModal(equipo)"
                    title="Editar"
                  />
                  <q-btn
                    color="negative"
                    icon="delete"
                    size="sm"
                    round
                    dense
                    @click="openDeleteModal(equipo)"
                    title="Eliminar"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="teamStore.team.length" class="flex justify-center mt-5">
        <q-btn class="btq" @click="openModal()" label="Crear Equipo" />
      </div>

      <div v-else class="text-center py-10">
        <h5 class="text-gray-600 mb-4">No hay Equipos Disponibles</h5>
        <q-btn class="btq" @click="openModal()" label="Crear Equipo" />
      </div>
    </div>
  </div>

  <ModalTeam
    v-if="showModal"
    :update-team="updateTeam"
    v-model="showModal"
    @cancel="closeModal"
    @confirm="saveTeam"
  />

  <FormDeleteTeam
    v-if="deleteModal && teamStore.currentTeam.id"
    @confirm="deleteTeam(teamStore.currentTeam.id)"
    @cancel="closeDeleteModal"
  />

  <q-dialog v-model="showImageDialog" persistent transition-show="fade" class="backdrop-blur-sm">
    <q-card
      class="relative bg-transparent shadow-2xl flex items-center justify-center p-0"
      style="backdrop-filter: blur(8px); background: rgba(0, 0, 0, 0.5)"
    >
      <q-btn
        icon="close"
        color="white"
        flat
        round
        size="md"
        class="absolute top-2 right-2 z-10"
        @click="showImageDialog = false"
      />
      <img
        :src="selectedImage"
        alt="Logo equipo grande"
        class="max-w-[90vw] max-h-[80vh] rounded-2xl border-4 border-sky-400 shadow-2xl bg-white"
        style="object-fit: contain"
      />
    </q-card>
  </q-dialog>
</template>

<style scoped>
.btq {
  color: white;
  background: linear-gradient(to right, #f2b71d, black);
  border-radius: 10px;
  border: 1px solid black;
}
table {
  border-radius: 1rem;
  overflow: hidden;
}
</style>
