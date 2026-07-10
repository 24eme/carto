const { createApp, ref } = Vue

import Carte from "./carte.js";

const app = createApp({
  components: { Carte, },
  setup() {
      const message = ref('Hello vue!')
      return { message }
  }
}).mount('#app')
