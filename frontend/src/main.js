import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';

import App from './App.vue'
import router from './router'
import Button from "primevue/button"
/* import { localesEL } from './locales/localesEL'
import { localesFR } from './locales/localesFR'
*/
import { localesEN } from './locales/localesEN'

import './assets/base.css'

const app = createApp(App)
const pinia = createPinia()

const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('lang') || 'en',
  /* fallbackLocale: 'el', */
  messages: {
    en: localesEN,
    /* el: localesEL, 
    fr: localesFR
    */
  },
})

app.use(pinia)
app.use(router)
app.use(i18n)
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
});
app.component('Button', Button);
app.mount('#app')
