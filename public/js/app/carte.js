const { onMounted } = Vue

export default {
  name: "Carte",
  props: ["id", "height", "width"],
  setup(props) {
    onMounted(() => {
      const etages = {
        "RDC": L.imageOverlay("/data/carte_placeholder_2.jpg", [[0, 0], [1414, 2000]]),
        "Étage 1": L.imageOverlay("/data/carte_placeholder.png", [[0, 0], [1081, 1536]]),
      }

      const map = L.map(props.id, {
        contextmenu: true,
        zoomControl: true,
        minZoom: -1,
        maxZoom: 10,
        maxNativeZoom: 5,
        zoomSnap: 0,
        boxZoom: false,
        wheelDebounceTime: 100,
        crs: L.CRS.Simple,
        layers: [etages.RDC],
      })

      L.control.layers(etages).addTo(map);
      map.fitBounds(etages.RDC.getBounds())
    })
  },
  template: `
    <div :id="id" :style="{ height: height, width: width }"></div>
  `
}
