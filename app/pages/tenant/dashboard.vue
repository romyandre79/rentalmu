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

const tenantBookings = computed(() =>
  authStore.user?.tenantId ? rentalStore.getBookingsByTenant(authStore.user.tenantId) : []
);

const stats = computed(() => [
  {
    label: 'Total Vehicles',
    value: tenantVehicles.value.length,
    icon: 'fa-car',
    color: 'bg-blue-500',
  },
  {
    label: 'Active Bookings',
    value: tenantBookings.value.filter(b => b.status === 'pending' || b.status === 'confirmed')
      .length,
    icon: 'fa-calendar-check',
    color: 'bg-green-500',
  },
  {
    label: 'Total Revenue',
    value: formatPrice(
      tenantBookings.value
        .filter(b => b.status === 'completed')
        .reduce((sum, b) => sum + b.totalPrice, 0)
    ),
    icon: 'fa-wallet',
    color: 'bg-purple-500',
  },
  {
    label: 'Pending',
    value: tenantBookings.value.filter(b => b.status === 'pending').length,
    icon: 'fa-clock',
    color: 'bg-orange-500',
  },
]);

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);
};

const logout = () => {
  authStore.logout();
  router.push('/');
};

useHead({
  title: 'Dashboard | Rentalmu Partner',
});
</script>

<template>
  <div class="min-h-screen bg-slate-100">
    <!-- Header -->
    <header class="bg-slate-900 text-white py-4 px-6">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div class="flex items-center gap-4">
          <NuxtLink to="/" class="flex items-center gap-2">
            <div class="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
              <i class="fa-solid fa-car"></i>
            </div>
            <span class="text-xl font-bold">Rental<span class="text-primary-500">mu</span></span>
          </NuxtLink>
          <span class="text-slate-400">|</span>
          <span class="text-sm text-slate-400">Partner Dashboard</span>
        </div>
        <div class="flex items-center gap-4">
          <span class="text-sm">{{ authStore.user?.businessName }}</span>
          <button @click="logout" class="text-slate-400 hover:text-white">
            <i class="fa-solid fa-right-from-bracket"></i>
          </button>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-6 py-8">
      <!-- Welcome -->
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-slate-900">Welcome, {{ authStore.user?.fullName }}!</h1>
        <p class="text-slate-500">Manage your rental business from here</p>
      </div>

      <!-- Stats -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div v-for="stat in stats" :key="stat.label" class="bg-white rounded-2xl shadow-lg p-6">
          <div class="flex items-center gap-4">
            <div
              :class="[
                stat.color,
                'w-12 h-12 rounded-xl flex items-center justify-center text-white',
              ]"
            >
              <i :class="['fa-solid', stat.icon]"></i>
            </div>
            <div>
              <div class="text-2xl font-bold text-slate-900">{{ stat.value }}</div>
              <div class="text-sm text-slate-500">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="grid lg:grid-cols-2 gap-6">
        <!-- Recent Bookings -->
        <div class="bg-white rounded-2xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <h2 class="font-bold text-lg text-slate-900">Recent Bookings</h2>
            <NuxtLink to="/tenant/bookings" class="text-sm text-primary-500 hover:underline"
              >View All</NuxtLink
            >
          </div>

          <div v-if="tenantBookings.length === 0" class="text-center py-8 text-slate-400">
            <i class="fa-solid fa-calendar-xmark text-4xl mb-2"></i>
            <p>No bookings yet</p>
          </div>

          <div v-else class="space-y-4">
            <div
              v-for="booking in tenantBookings.slice(0, 5)"
              :key="booking.id"
              class="flex items-center justify-between p-3 bg-slate-50 rounded-xl"
            >
              <div>
                <div class="font-medium text-slate-900">{{ booking.customerName }}</div>
                <div class="text-sm text-slate-500">{{ booking.pickupDate }}</div>
              </div>
              <span
                :class="[
                  'px-3 py-1 rounded-full text-xs font-medium',
                  booking.status === 'pending'
                    ? 'bg-orange-100 text-orange-600'
                    : booking.status === 'confirmed'
                      ? 'bg-green-100 text-green-600'
                      : booking.status === 'completed'
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-red-100 text-red-600',
                ]"
              >
                {{ booking.status }}
              </span>
            </div>
          </div>
        </div>

        <!-- My Vehicles -->
        <div class="bg-white rounded-2xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <h2 class="font-bold text-lg text-slate-900">My Vehicles</h2>
            <NuxtLink to="/tenant/vehicles" class="text-sm text-primary-500 hover:underline"
              >Manage</NuxtLink
            >
          </div>

          <div v-if="tenantVehicles.length === 0" class="text-center py-8 text-slate-400">
            <i class="fa-solid fa-car-side text-4xl mb-2"></i>
            <p>No vehicles added yet</p>
            <NuxtLink
              to="/tenant/vehicles/add"
              class="mt-4 inline-block px-4 py-2 bg-primary-500 text-white rounded-xl text-sm"
            >
              Add Vehicle
            </NuxtLink>
          </div>

          <div v-else class="space-y-4">
            <div
              v-for="vehicle in tenantVehicles.slice(0, 5)"
              :key="vehicle.id"
              class="flex items-center gap-4 p-3 bg-slate-50 rounded-xl"
            >
              <img
                :src="vehicle.image"
                :alt="vehicle.name"
                class="w-16 h-12 object-cover rounded-lg"
              />
              <div class="flex-1">
                <div class="font-medium text-slate-900">{{ vehicle.name }}</div>
                <div class="text-sm text-primary-500">{{ formatPrice(vehicle.price) }}/day</div>
              </div>
              <span :class="vehicle.available ? 'text-green-500' : 'text-red-500'" class="text-sm">
                {{ vehicle.available ? 'Available' : 'Unavailable' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="mt-8 grid sm:grid-cols-3 gap-4">
        <NuxtLink
          to="/tenant/vehicles/add"
          class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all flex items-center gap-4"
        >
          <div
            class="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center"
          >
            <i class="fa-solid fa-plus"></i>
          </div>
          <div>
            <div class="font-bold text-slate-900">Add Vehicle</div>
            <div class="text-sm text-slate-500">List a new vehicle</div>
          </div>
        </NuxtLink>

        <NuxtLink
          to="/tenant/vehicles"
          class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all flex items-center gap-4"
        >
          <div
            class="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center"
          >
            <i class="fa-solid fa-car-side"></i>
          </div>
          <div>
            <div class="font-bold text-slate-900">Manage Vehicles</div>
            <div class="text-sm text-slate-500">Edit your listings</div>
          </div>
        </NuxtLink>

        <NuxtLink
          to="/tenant/bookings"
          class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all flex items-center gap-4"
        >
          <div
            class="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center"
          >
            <i class="fa-solid fa-calendar"></i>
          </div>
          <div>
            <div class="font-bold text-slate-900">View Bookings</div>
            <div class="text-sm text-slate-500">Manage reservations</div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
