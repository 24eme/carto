const { onMounted, inject } = Vue

export default {
  name: "ajoutPoint",
  setup() {
    const router = VueRouter.useRouter()

    return { router }
  },
  template: `
    <div>
    </div>
  `
}
