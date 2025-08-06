<script setup>
import Navar from '@/components/Navar.vue'
</script>

<template>
  <Navar />
  <div class="min-w-auto min-h-auto flex justify-start items-center overflow-hidden">
    <div class="relative h-[80vh] mt-10 mb-10 ml-5 w-1/2 bg-lime-400 border-2 border-lime-600">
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
  </div>
</template>
