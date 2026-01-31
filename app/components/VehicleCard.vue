<script setup lang="ts">
import type { Vehicle } from '~/store/rental';
import { useRentalStore } from '~/store/rental';

const props = defineProps<{
  vehicle: Vehicle;
}>();

const rentalStore = useRentalStore();
const tenant = computed(() => rentalStore.getTenantById(props.vehicle.tenantId));

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);
};

const categoryColors: Record<string, string> = {
  car: 'bg-blue-500',
  motorcycle: 'bg-green-500',
  van: 'bg-purple-500',
  luxury: 'bg-yellow-500',
};
</script>

<template>
  <article
    class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
  >
    <!-- Image -->
    <div class="relative h-48 overflow-hidden bg-slate-100">
      <img
        :src="vehicle.image"
        :alt="vehicle.name"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <span
        :class="[
          categoryColors[vehicle.category],
          'absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold uppercase text-white',
        ]"
      >
        {{ vehicle.category }}
      </span>
      <div
        v-if="!vehicle.available"
        class="absolute inset-0 bg-slate-900/60 flex items-center justify-center"
      >
        <span class="text-white font-semibold bg-red-500 px-4 py-2 rounded-full"
          >Not Available</span
        >
      </div>
    </div>

    <!-- Content -->
    <div class="p-5">
      <div class="flex items-center justify-between mb-2">
        <h3 class="font-bold text-slate-900 text-lg">{{ vehicle.name }}</h3>
        <div class="flex items-center gap-1">
          <i class="fa-solid fa-star text-yellow-400 text-sm"></i>
          <span class="text-sm font-medium">{{ vehicle.rating }}</span>
        </div>
      </div>

      <p v-if="tenant" class="text-primary-500 text-sm font-medium mb-3">{{ tenant.name }}</p>

      <!-- Specs -->
      <div class="flex items-center gap-4 text-xs text-slate-500 mb-4">
        <span class="flex items-center gap-1">
          <i class="fa-solid fa-user"></i>
          {{ vehicle.seats }}
        </span>
        <span class="flex items-center gap-1">
          <i class="fa-solid fa-gear"></i>
          {{ vehicle.transmission }}
        </span>
        <span class="flex items-center gap-1">
          <i class="fa-solid fa-gas-pump"></i>
          {{ vehicle.fuel }}
        </span>
      </div>

      <!-- Price & Action -->
      <div class="pt-4 border-t border-slate-100">
        <div class="flex items-baseline gap-1 mb-3">
          <span class="font-bold text-primary-500 text-xl">{{ formatPrice(vehicle.price) }}</span>
          <span class="text-slate-500 text-xs">/day</span>
        </div>
        <NuxtLink
          :to="`/vehicles/${vehicle.id}`"
          class="block w-full text-center px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-all"
        >
          Rent Now
        </NuxtLink>
      </div>
    </div>
  </article>
</template>
