<script setup>
import Navar from '@/components/Navar.vue'
</script>

<template>
  <Navar />
  <div class="w-full h-screen flex justify-center items-center">
    <div class="relative h-[700px] w-[600px] bg-lime-400 border-2 border-lime-600">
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
        class="h-20 w-[250px] border-8 border-x-white border-b-white border-t-transparent flex translate-x-[70%] translate-y-[770%] rotate-x-180"
      >
        <div class="absolute -top-2 left-[30%] h-7 w-5 bg-white z-10"></div>
      </div>
    </div>
  </div>
</template>
