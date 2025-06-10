<script setup>
import { ref } from 'vue'

const title = ref('')
</script>

<template>
  <div class="bg-amber-300 w-full h-screen flex justify-center items-center">
    <div class="flex flex-col items-center gap-4">
      <h2 class="text-xl font-bold">{{ title }}</h2>
      <input type="text" v-model="title" class="px-4 py-2 rounded shadow" />
    </div>
  </div>
</template>

<style scoped></style>
