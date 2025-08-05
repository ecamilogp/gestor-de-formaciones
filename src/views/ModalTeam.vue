<script setup lang="ts">
import type { CreateTeam } from '@/interfaces/teamInterface'
import { useTeamStore } from '@/stores/teamStore'
import showNotify from '@/utils/showNotify'
import { ref, watch } from 'vue'

const props = defineProps<{
  updateTeam?: CreateTeam
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'confirm', team: CreateTeam): void
  (e: 'cancel'): void
  (e: 'update:modelValue', value: boolean): void
  (e: 'color'): void
}>()

const teamStore = useTeamStore()

const formTeam = ref<CreateTeam>({
  name: '',
  logo: '',
  id: 0,
  players: [],
  color: '#f2b71d',
  ...props.updateTeam,
})

const logoPreview = ref<string | undefined>(formTeam.value.logo || undefined)
const localShowModal = ref(props.modelValue)

watch(
  () => props.updateTeam,
  (val) => {
    if (val) {
      formTeam.value = { ...val }
      logoPreview.value = val.logo
    } else {
      formTeam.value = { name: '', logo: '', id: 0, players: [], color: '#f2b71d' }
      logoPreview.value = undefined
    }
  },
  { immediate: true },
)

const closeDialog = () => {
  emit('cancel')
  localShowModal.value = false
}

const saveTeam = () => {
  if (!formTeam.value.name || !formTeam.value.logo) {
    showNotify('negative', 'Debes ingresar nombre  y logo')
    return
  }
  emit('confirm', { ...formTeam.value })
  showNotify(
    'positive',
    props.updateTeam ? 'Edición de Equipo exitosa' : 'Creación de Equipo exitosa',
  )
  localShowModal.value = false
}

async function onFileChange(e: Event) {
  const files = (e.target as HTMLInputElement)?.files
  if (files && files[0]) {
    const base64 = await teamStore.getImagePreview(files[0])
    formTeam.value.logo = base64
    logoPreview.value = base64
  }
}
</script>

<template>
  <q-dialog v-model="localShowModal" :overlay="true" class="backdrop-blur-sm">
    <q-card class="q-pa-md" style="width: 400px; max-width: 90vw">
      <q-card-section
        class="bg-gradient-to-l from-black to-[#f2b71d] text-white font-semibold rounded-lg shadow-md"
      >
        <div class="font-semibol text-2xl text-center">
          {{ props.updateTeam ? 'Editar Equipo' : 'Crear Equipo' }}
        </div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="saveTeam">
          <q-input
            v-model="formTeam.name"
            label="Nombre del equipo"
            required
            color="primary"
            class="q-mb-md mt-5"
            dense
          >
            <template #prepend>
              <q-icon name="group" />
            </template>
          </q-input>

          <div class="q-mb-md flex items-center gap-3">
            <q-icon name="palette" />
            <label for="color-input" class="text-sm font-medium">Color principal del equipo </label>
            <input
              id="color-input"
              v-model="formTeam.color"
              type="color"
              class="w-10 h-10 mb-3 cursor-pointer"
            />
          </div>

          <div class="q-mb-md flex items-center gap-3">
            <label class="cursor-pointer flex items-center gap-2">
              <q-icon name="image" size="md" />
              <span>Seleccionar logo</span>
              <input type="file" accept="image/*" class="hidden" @change="onFileChange" />
            </label>
          </div>

          <div v-if="logoPreview" class="flex justify-center q-mb-md">
            <img
              :src="logoPreview"
              alt="Logo preview"
              class="w-64 h-40 mt-10 object-contain border"
            />
          </div>
        </q-form>
      </q-card-section>

      <q-card-actions align="right" class="pt-2">
        <q-btn label="Cancelar" color="negative" @click="closeDialog" flat />
        <q-btn label="Guardar" color="positive" @click="saveTeam" flat />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>
