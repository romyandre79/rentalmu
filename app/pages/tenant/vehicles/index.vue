<script setup lang="ts">
import { useAuthStore } from '~/store/auth';
import { useRentalStore } from '~/store/rental';

definePageMeta({
  layout: 'blank',
  middleware: ['tenant'],
});

const authStore = useAuthStore();
const rentalStore = useRentalStore();
const router = useRouter();

const tenantVehicles = computed(() =>
  authStore.user?.tenantId ? rentalStore.getVehiclesByTenant(authStore.user.tenantId) : []
);

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);
};

const editVehicle = (id: string) => {
  router.push(`/tenant/vehicles/${id}`);
};

const toggleAvailability = async (vehicleId: string) => {
  const vehicle = rentalStore.getVehicleById(vehicleId);
  if (vehicle) {
    await rentalStore.updateVehicle(vehicleId, { available: !vehicle.available });
  }
};

const deleteVehicle = async (id: string) => {
  if (confirm('Are you sure you want to delete this vehicle?')) {
    await rentalStore.deleteVehicle(id);
  }
};

useHead({
  title: 'My Vehicles | Rentalmu Partner',
});
</script>

<template>
  <div class="min-h-screen bg-slate-100">
    <!-- Header -->
    <header class="bg-slate-900 text-white py-4 px-6">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div class="flex items-center gap-4">
          <NuxtLink to="/tenant/dashboard" class="flex items-center gap-2">
            <div class="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
              <i class="fa-solid fa-car"></i>
            </div>
            <span class="text-xl font-bold">Rental<span class="text-primary-500">mu</span></span>
          </NuxtLink>
          <span class="text-slate-400">|</span>
          <span class="text-sm text-slate-400">Vehicle Management</span>
        </div>
        <NuxtLink to="/tenant/dashboard" class="text-slate-400 hover:text-white">
          <i class="fa-solid fa-arrow-left mr-2"></i>Back to Dashboard
        </NuxtLink>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-6 py-8">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">My Vehicles</h1>
          <p class="text-slate-500">Manage your vehicle listings</p>
        </div>
        <NuxtLink
          to="/tenant/vehicles/add"
          class="px-5 py-3 bg-primary-500 text-white font-semibold rounded-xl shadow-lg hover:bg-primary-600 transition-colors flex items-center gap-2"
        >
          <i class="fa-solid fa-plus"></i>
          Add Vehicle
        </NuxtLink>
      </div>

      <!-- Vehicles Table -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div v-if="tenantVehicles.length === 0" class="p-12 text-center text-slate-400">
          <i class="fa-solid fa-car-side text-5xl mb-4"></i>
          <h3 class="text-lg font-semibold text-slate-600 mb-2">No vehicles yet</h3>
          <p class="mb-4">Start by adding your first vehicle</p>
          <NuxtLink to="/tenant/vehicles/add" class="text-primary-500 hover:underline">
            Add Vehicle
          </NuxtLink>
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>
                <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">Vehicle</th>
                <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">Category</th>
                <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">Price/Day</th>
                <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">Status</th>
                <th class="text-right px-6 py-4 text-sm font-semibold text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="vehicle in tenantVehicles" :key="vehicle.id" class="hover:bg-slate-50">
                <td class="px-6 py-4">
                  <div class="flex items-center gap-4">
                    <img
                      :src="vehicle.image"
                      :alt="vehicle.name"
                      class="w-16 h-12 object-cover rounded-lg"
                    />
                    <div>
                      <div class="font-semibold text-slate-900">{{ vehicle.name }}</div>
                      <div class="text-sm text-slate-500">
                        {{ vehicle.seats }} seats • {{ vehicle.transmission }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span
                    class="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm capitalize"
                  >
                    {{ vehicle.category }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <span class="font-semibold text-primary-500">{{
                    formatPrice(vehicle.price)
                  }}</span>
                </td>
                <td class="px-6 py-4">
                  <button
                    @click="toggleAvailability(vehicle.id)"
                    :class="[
                      'px-3 py-1 rounded-full text-sm font-medium',
                      vehicle.available ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600',
                    ]"
                  >
                    {{ vehicle.available ? 'Available' : 'Unavailable' }}
                  </button>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex items-center justify-end gap-2">
                    <button
                      @click="editVehicle(vehicle.id)"
                      class="p-2 text-slate-400 hover:text-primary-500 hover:bg-primary-50 rounded-lg"
                    >
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button
                      @click="deleteVehicle(vehicle.id)"
                      class="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
