import { createApp } from 'vue'
import App from './App.vue'
import './style.css'   // ✅ ajout pour charger Tailwind
import { Icon } from "@iconify/vue";
createApp(App).component(Icon).mount('#app')
