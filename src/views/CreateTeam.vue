<script setup>
import Navar from '@/components/Navar.vue'
import { ref } from 'vue'

const crearEquipo = ref(false)

function abrirTabla() {
  crearEquipo.value = true
}
</script>

<template>
  <Navar />

  <div class="p-10 bg-gray-50 min-h-screen">
    <button
      v-if="!crearEquipo"
      @click="abrirTabla"
      class="bg-sky-400 text-black px-4 py-2 rounded hover:bg-sky-600"
    >
      Crear equipo
    </button>

    <div v-else>
      <table class="min-w-[50%] table-auto border border-gray-300 mt-4">
        <thead>
          <tr class="bg-gray-200">
            <th class="border px-4 py-2 text-left">Nombre</th>
            <th class="border px-4 py-2 text-left">Edad</th>
            <th class="border px-4 py-2 text-left">País</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="border px-4 py-2">Juan</td>
            <td class="border px-4 py-2">25</td>
            <td class="border px-4 py-2">Colombia</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
