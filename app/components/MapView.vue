<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';

// Leaflet types
declare const L: any;

interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  title: string;
  popup?: string;
}

const props = withDefaults(
  defineProps<{
    markers?: MapMarker[];
    center?: [number, number];
    zoom?: number;
    height?: string;
  }>(),
  {
    markers: () => [],
    center: () => [-8.4095, 115.1889], // Bali center
    zoom: 10,
    height: '400px',
  }
);

const emit = defineEmits<{
  (e: 'markerClick', marker: MapMarker): void;
}>();

const mapContainer = ref<HTMLElement | null>(null);
let map: any = null;
let markerLayer: any = null;

const initMap = () => {
  if (!mapContainer.value || typeof L === 'undefined') return;

  // Create map
  map = L.map(mapContainer.value).setView(props.center, props.zoom);

  // Add tile layer (OpenStreetMap)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  // Create marker layer group
  markerLayer = L.layerGroup().addTo(map);

  // Add initial markers
  updateMarkers();
};

const updateMarkers = () => {
  if (!markerLayer) return;

  // Clear existing markers
  markerLayer.clearLayers();

  // Add new markers
  props.markers.forEach(m => {
    const marker = L.marker([m.lat, m.lng]).addTo(markerLayer);

    if (m.popup) {
      marker.bindPopup(m.popup);
    }

    marker.on('click', () => {
      emit('markerClick', m);
    });
  });
};

// Watch for marker changes
watch(() => props.markers, updateMarkers, { deep: true });

onMounted(() => {
  // Load Leaflet dynamically
  if (typeof window !== 'undefined') {
    const checkLeaflet = () => {
      if (typeof L !== 'undefined') {
        initMap();
      } else {
        setTimeout(checkLeaflet, 100);
      }
    };
    checkLeaflet();
  }
});
</script>

<template>
  <div ref="mapContainer" :style="{ height }" class="rounded-xl overflow-hidden z-0"></div>
</template>
