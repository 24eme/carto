const { onMounted } = Vue

export default {
  name: "Carte",
  props: ["id"],
  setup(props) {
    onMounted(() => {
      const map = L.map(props.id).setView([51.505, -0.09], 13)
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '© OpenStreetMap'
      }).addTo(map);
    })
  },
  template: `
    <div :id="id" style="height: 100dvh; width: 100dvw"></div>
  `
}
