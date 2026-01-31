<script setup lang="ts">
import { useRentalStore } from '~/store/rental';

const rentalStore = useRentalStore();
const router = useRouter();

const search = ref('');
const activeCategory = ref('all');
const showMap = ref(false);

const categories = [
  { id: 'all', name: 'All Vehicles', icon: 'fa-th-large' },
  { id: 'car', name: 'Cars', icon: 'fa-car' },
  { id: 'motorcycle', name: 'Motorcycles', icon: 'fa-motorcycle' },
  { id: 'van', name: 'Vans', icon: 'fa-van-shuttle' },
  { id: 'luxury', name: 'Luxury', icon: 'fa-gem' },
];

const filteredVehicles = computed(() => {
  let result = rentalStore.vehicles;

  if (activeCategory.value !== 'all') {
    result = result.filter(v => v.category === activeCategory.value);
  }

  if (search.value) {
    const q = search.value.toLowerCase();
    result = result.filter(
      v => v.name.toLowerCase().includes(q) || v.description.toLowerCase().includes(q)
    );
  }

  return result;
});

// Map markers from vehicles
const mapMarkers = computed(() => {
  return filteredVehicles.value.map(v => ({
    id: v.id,
    lat: v.lat,
    lng: v.lng,
    title: v.name,
    popup: `<strong>${v.name}</strong><br/>IDR ${v.price.toLocaleString()}/day`,
  }));
});

const handleMarkerClick = (marker: any) => {
  router.push(`/vehicles/${marker.id}`);
};

useHead({
  title: 'Browse Vehicles | Rentalmu',
});
</script>

<template>
  <div class="pt-4">
    <!-- Search Header -->
    <section class="bg-gradient-to-r from-primary-500 to-primary-600 py-8 px-4">
      <div class="max-w-6xl mx-auto">
        <h1 class="text-2xl md:text-3xl font-bold text-white mb-4">
          <i class="fa-solid fa-car mr-3"></i>Browse Vehicles
        </h1>

        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1 relative">
            <input
              v-model="search"
              type="text"
              placeholder="Search vehicles..."
              class="w-full px-4 py-3.5 pl-11 rounded-xl border-0 focus:ring-2 focus:ring-white/50 outline-none"
            />
            <i
              class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            ></i>
          </div>
          <button
            @click="showMap = !showMap"
            :class="[
              'px-5 py-3 rounded-xl font-medium flex items-center gap-2 transition-all',
              showMap ? 'bg-white text-primary-600' : 'bg-white/20 text-white hover:bg-white/30',
            ]"
          >
            <i :class="showMap ? 'fa-solid fa-list' : 'fa-solid fa-map'"></i>
            {{ showMap ? 'List View' : 'Map View' }}
          </button>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="py-4 px-4 border-b border-slate-200 bg-white sticky top-16 z-30">
      <div class="max-w-6xl mx-auto flex gap-3 overflow-x-auto pb-2">
        <button
          v-for="cat in categories"
          :key="cat.id"
          @click="activeCategory = cat.id"
          :class="[
            'flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all',
            activeCategory === cat.id
              ? 'bg-primary-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
          ]"
        >
          <i :class="['fa-solid', cat.icon]"></i>
          {{ cat.name }}
        </button>
      </div>
    </section>

    <!-- Map View -->
    <section v-if="showMap" class="px-4 py-6 bg-slate-100">
      <div class="max-w-6xl mx-auto">
        <ClientOnly>
          <MapView :markers="mapMarkers" height="500px" @markerClick="handleMarkerClick" />
          <template #fallback>
            <div class="h-[500px] bg-slate-200 rounded-xl flex items-center justify-center">
              <i class="fa-solid fa-spinner fa-spin text-3xl text-slate-400"></i>
            </div>
          </template>
        </ClientOnly>
      </div>
    </section>

    <!-- Results (Grid View) -->
    <section v-else class="py-8 px-4">
      <div class="max-w-6xl mx-auto">
        <p class="text-slate-500 mb-6">{{ filteredVehicles.length }} vehicles found</p>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <VehicleCard v-for="vehicle in filteredVehicles" :key="vehicle.id" :vehicle="vehicle" />
        </div>

        <div v-if="filteredVehicles.length === 0" class="text-center py-16">
          <i class="fa-solid fa-car-side text-6xl text-slate-300 mb-4"></i>
          <h3 class="text-xl font-semibold text-slate-700 mb-2">No vehicles found</h3>
          <p class="text-slate-500">Try adjusting your search or filters</p>
        </div>
      </div>
    </section>
  </div>
</template>
