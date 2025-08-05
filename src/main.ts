import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { Notify, Quasar } from 'quasar'

import './assets/style.css'

import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/src/css/index.sass'

import App from './App.vue'
import router from './router'
import PrimeVue from 'primevue/config'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(Quasar, {
  plugins: { Notify },
})
app.use(router)
app.use(PrimeVue)

app.mount('#app')
