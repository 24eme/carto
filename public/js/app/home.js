const { onMounted, inject } = Vue

import Carte from "./carte.js";

export default {
  name: "Home",
  components: { Carte, },
  setup() {
    const router = VueRouter.useRouter()

    return { router }
  },
  template: `
    <div>
      <Carte id="carte" height="70dvh" width="100%"></Carte>
      <div class="d-grid gap-2 col-11 mx-auto mb-2 fixed-bottom">
        <button class="btn btn-primary" type="button" @click="router.push('/ajout-point')">
          Ajouter un point
        </button>
      </div>
    </div>
  `
}
