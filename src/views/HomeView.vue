<script setup lang="ts">
import { ref, onMounted } from 'vue'
const imageColor = ref(false)

onMounted(() => {
  setTimeout(() => {
    imageColor.value = true
  }, 2500)
})
</script>

<template>
  <div
    class="min-h-screen bg-[#171717] w-full flex flex-col justify-center items-center px-4 text-center"
  >
    <div class="relative w-[500px] mt-52 z-0 translate-y-10">
      <img
        src="../assets/images/logo-2.svg"
        alt="Logo del gestor"
        class="logo w-full h-[330px] z-10 relative -translate-y-64"
      />
      <img
        src="../assets/images/team-4.png"
        alt="Imagen del equipo"
        class="team-image absolute bottom-4 left-1/2 w-full max-w-[480px] z-10 transform -translate-x-1/2 hover:scale-110"
        :class="{
          'brightness-0 invert-75': !imageColor,
          'brightness-100 invert-0': imageColor,
        }"
        :style="{ transition: 'filter 2.5s ease' }"
      />
    </div>

    <h1 class="mt-3 text-white font-bold text-xl sm:text-2xl md:text-3xl font-lato">
      <span class="typing-effect">Bienvenidos al Gestor de Formaciones</span>
    </h1>

    <router-link
      to="/create-team"
      class="text-white bg-[#F2B71D] text-[20px] p-2 rounded-2xl w-50 underline -translate-y-5 hover:bg-[#f2b61de7]"
    >
      iniciar
    </router-link>
  </div>
</template>

<style scoped>
.typing-effect {
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  border-right: 2px solid white;
  animation:
    typing 4s steps(40, end) forwards,
    blink 0.75s step-end infinite;
}

/* Revela el texto progresivamente */
@keyframes typing {
  from {
    max-width: 0;
  }
  to {
    max-width: 100%;
  }
}

/* Parpadeo del cursor */
@keyframes blink {
  50% {
    border-color: transparent;
  }
}
</style>
