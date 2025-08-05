<script setup lang="ts">
import type { CreatePlayer } from '@/interfaces/playerInterface'
import showNotify from '@/utils/showNotify'
import { ref, watch } from 'vue'

const props = defineProps<{
  modelValue: boolean
  updatePlayer?: CreatePlayer
}>()

const emit = defineEmits<{
  (e: 'confirm', player: CreatePlayer): void
  (e: 'cancel'): void
  (e: 'update:modelValue', value: boolean): void
}>()

const localShowModal = ref(props.modelValue)

watch(
  () => props.modelValue,
  (val) => {
    localShowModal.value = val
  },
)

watch(
  () => localShowModal.value,
  (val) => {
    emit('update:modelValue', val)
  },
)

const formPlayer = ref<CreatePlayer>({
  id: 0,
  name: '',
  lastName: '',
  position: '',
  number: 0,
  teamId: 0,
  ...props.updatePlayer,
})

watch(
  () => props.updatePlayer,
  (val) => {
    formPlayer.value = val
      ? { ...val }
      : {
          id: 0,
          name: '',
          lastName: '',
          position: '',
          number: 0,
          teamId: 0,
        }
  },
  { immediate: true },
)

const closeDialog = () => {
  emit('cancel')
  localShowModal.value = false
}

const savePlayer = () => {
  const { name, lastName, number, position } = formPlayer.value

  if (!name || !lastName || !position || number <= 0) {
    showNotify('negative', 'Completa todos los campos correctamente')
    return
  }

  emit('confirm', { ...formPlayer.value })
  showNotify(
    'positive',
    props.updatePlayer ? 'Jugador actualizado correctamente' : 'Jugador creado exitosamente',
  )
  localShowModal.value = false
}
</script>

<template>
  <q-dialog v-model="localShowModal" persistent>
    <q-card class="q-pa-md" style="width: 400px; max-width: 90vw">
      <q-card-section class="bg-gradient-to-l from-black to-blue-500 text-white font-semibold">
        <div class="text-2xl text-center">
          {{ props.updatePlayer ? 'Editar Jugador' : 'Crear Jugador' }}
        </div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="savePlayer" class="q-gutter-md">
          <q-input
            v-model="formPlayer.name"
            label="Nombres"
            dense
            outlined
            color="primary"
            required
          />
          <q-input
            v-model="formPlayer.lastName"
            label="Apellidos"
            dense
            outlined
            color="primary"
            required
          />
          <q-input
            v-model="formPlayer.number"
            label="Número"
            type="number"
            dense
            outlined
            color="primary"
            required
          />
          <q-input
            v-model="formPlayer.position"
            label="Posición"
            dense
            outlined
            color="primary"
            required
          />
        </q-form>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Cancelar" color="negative" @click="closeDialog" />
        <q-btn flat label="Guardar" color="positive" @click="savePlayer" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>
