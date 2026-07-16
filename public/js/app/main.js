const { createApp, ref } = Vue
const { createRouter, createWebHashHistory } = VueRouter

import Home from "./home.js";
import AjoutPoint from "./ajout-point.js";

const routes = [
  { path: '/', component: Home, props: { id: 'carte', height: '70dvh', width: '100%' } },
  { path: '/ajout-point', component: AjoutPoint },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

const app = createApp({
  setup() {
      const message = ref('Hello vue!')
      return { message }
  }
}).use(router).mount('#app')
