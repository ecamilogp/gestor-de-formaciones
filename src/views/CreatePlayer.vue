<script setup lang="ts">
import Navar from '@/components/Navar.vue'
import { onBeforeMount } from 'vue'
import { useTeamStore } from '@/stores/teamStore'
import { useRouter } from 'vue-router'

const router = useRouter()
const teamStore = useTeamStore()

onBeforeMount(() => {
  teamStore.recoverTeam()
})

function goToPlayersDetails(equipo: { name: string; id: number }) {
  router.push({
    name: 'PlayersDetails',
    params: {
      team: equipo.name,
      id: equipo.id,
    },
  })
}
</script>

<template>
  <Navar />
  <div class="p-4">
    <div class="flex justify-center items-center">
      <h1 class="text-4xl font-bold text-center w-full">Añadir jugadores ⚽️</h1>
    </div>

    <div v-if="teamStore.team.length">
      <table class="min-w-ful divide-y divide-neutral-300 mx-auto mt-2 shadow-2xl">
        <thead class="bg-black">
          <tr>
            <th class="px-40 py-4 font-semibold text-white uppercase tracking-wider">
              equipos disponibles
            </th>
            <th class="px-40 py-4 font-semibold text-white uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="divide-y text-center divide-neutral-300">
          <tr
            v-for="equipo in teamStore.team"
            :key="equipo.id"
            class="hover:bg-stone-200 transition-colors duration-200"
          >
            <td class="px-6 py-4 font-semibold">{{ equipo.name }}</td>
            <td class="px-6 py-4 font-semibold">
              <div>
                <q-btn
                  color="green"
                  icon="person"
                  size="sm"
                  label="Añadir jugadores"
                  @click="goToPlayersDetails(equipo)"
                  title="Editar"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else>
      <p>No hay equipos disponibles.</p>
    </div>
  </div>
</template>
