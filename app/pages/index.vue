<script setup lang="ts">
import { useRentalStore } from '~/store/rental';

const rentalStore = useRentalStore();
const router = useRouter();

const searchForm = reactive({
  location: '',
  pickupDate: '',
  dropoffDate: '',
});

const featuredVehicles = computed(() => rentalStore.vehicles.slice(0, 4));

const handleSearch = () => {
  router.push('/vehicles');
};

const stats = [
  { icon: 'fa-car', value: '500+', label: 'Vehicles' },
  { icon: 'fa-users', value: '10K+', label: 'Happy Customers' },
  { icon: 'fa-store', value: '50+', label: 'Partners' },
  { icon: 'fa-star', value: '4.8', label: 'Average Rating' },
];
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section
      class="relative bg-gradient-to-br from-primary-500 via-primary-600 to-slate-900 py-16 md:py-24 px-4"
    >
      <div
        class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1920')] bg-cover bg-center opacity-10"
      ></div>

      <div class="relative max-w-6xl mx-auto text-center">
        <h1 class="text-3xl md:text-5xl font-bold text-white mb-4">Find Your Perfect Ride</h1>
        <p class="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
          Rent cars, motorcycles, and vans from trusted local providers across Indonesia
        </p>

        <!-- Search Card -->
        <div class="bg-white rounded-3xl shadow-2xl p-6 md:p-8 max-w-4xl mx-auto">
          <div class="grid md:grid-cols-4 gap-4">
            <div class="md:col-span-2 relative">
              <label class="block text-xs font-medium text-slate-500 mb-2 text-left"
                >Pickup Location</label
              >
              <div class="relative">
                <input
                  v-model="searchForm.location"
                  type="text"
                  placeholder="Where do you want to rent?"
                  class="w-full px-4 py-3.5 pl-11 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none"
                />
                <i
                  class="fa-solid fa-location-dot absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                ></i>
              </div>
            </div>

            <div>
              <label class="block text-xs font-medium text-slate-500 mb-2 text-left"
                >Pickup Date</label
              >
              <input
                v-model="searchForm.pickupDate"
                type="date"
                class="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
              />
            </div>

            <div>
              <label class="block text-xs font-medium text-slate-500 mb-2 text-left"
                >Drop-off Date</label
              >
              <input
                v-model="searchForm.dropoffDate"
                type="date"
                class="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
              />
            </div>
          </div>

          <button
            @click="handleSearch"
            class="mt-6 w-full md:w-auto px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <i class="fa-solid fa-magnifying-glass"></i>
            Search Vehicles
          </button>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="py-8 bg-white border-b border-slate-100">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div v-for="stat in stats" :key="stat.label" class="text-center">
            <div
              class="w-12 h-12 mx-auto mb-2 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center"
            >
              <i :class="['fa-solid', stat.icon]"></i>
            </div>
            <div class="text-2xl font-bold text-slate-900">{{ stat.value }}</div>
            <div class="text-sm text-slate-500">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Vehicles -->
    <section class="py-16 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-2xl md:text-3xl font-bold text-slate-900">Featured Vehicles</h2>
            <p class="text-slate-500">Popular picks from our partners</p>
          </div>
          <NuxtLink
            to="/vehicles"
            class="text-primary-500 hover:text-primary-600 font-semibold flex items-center gap-2"
          >
            View All <i class="fa-solid fa-arrow-right"></i>
          </NuxtLink>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <VehicleCard v-for="vehicle in featuredVehicles" :key="vehicle.id" :vehicle="vehicle" />
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="py-16 px-4 bg-slate-50">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Why Choose Rentalmu?</h2>
          <p class="text-slate-500">The best way to rent vehicles in Indonesia</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div class="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div
              class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center text-2xl"
            >
              <i class="fa-solid fa-shield-check"></i>
            </div>
            <h3 class="font-bold text-slate-900 text-lg mb-2">Trusted Partners</h3>
            <p class="text-slate-500">
              All rental providers are verified and reviewed by real customers
            </p>
          </div>

          <div class="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div
              class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl"
            >
              <i class="fa-solid fa-wallet"></i>
            </div>
            <h3 class="font-bold text-slate-900 text-lg mb-2">Best Prices</h3>
            <p class="text-slate-500">
              Compare prices from multiple providers and find the best deal
            </p>
          </div>

          <div class="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div
              class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-2xl"
            >
              <i class="fa-solid fa-headset"></i>
            </div>
            <h3 class="font-bold text-slate-900 text-lg mb-2">24/7 Support</h3>
            <p class="text-slate-500">Our customer support team is always ready to help</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA for Partners -->
    <section class="py-16 px-4 bg-gradient-to-r from-slate-900 to-slate-800">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-2xl md:text-3xl font-bold text-white mb-4">Own a Rental Business?</h2>
        <p class="text-slate-300 mb-8 max-w-2xl mx-auto">
          Join Rentalmu and reach thousands of customers looking for vehicles. Easy setup, no hidden
          fees.
        </p>
        <NuxtLink
          to="/tenant/register"
          class="inline-flex items-center gap-2 px-8 py-4 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-600 transition-colors"
        >
          <i class="fa-solid fa-store"></i>
          Become a Partner
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
