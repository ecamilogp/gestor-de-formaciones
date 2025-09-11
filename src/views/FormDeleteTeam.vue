<script setup>
const emit = defineEmits(['confirm', 'cancel'])

function deleteTeam() {
  emit('confirm')
  showNotify('negative', 'Equipo eliminado correctamente')
  closeDeleteModal()
}

const closeDeleteModal = () => {
  emit('cancel')
}
</script>

<template>
  <div class="fixed inset-0 flex items-center justify-center backdrop-blur-sm">
    <div
      class="relative bg-white border-2 border-solid border-black sm:p-8 rounded-lg shadow-xl w-full max-w-lg"
    >
      <q-card-section
        class="bg-gradient-to-l from-black to-[#f2b71d] text-white font-semibold rounded-lg shadow-md mb-5"
      >
        <div class="font-semibol text-3xl text-center">
          <h4>🚨 Eliminar Equipo</h4>
        </div>
      </q-card-section>

      <q-card-section>
        <p class="text-center text-2xl font-bold text-gray-700">
          ¿Está seguro que desea eliminar este equipo?
        </p>
      </q-card-section>

      <q-card-actions class="flex justify-center space-x-4 mt-2">
        <q-btn label="Confirmar" color="positive" @click="deleteTeam" />
        <q-btn label="Cancelar" color="negative" @click="closeDeleteModal" />
      </q-card-actions>
    </div>
  </div>
</template>
