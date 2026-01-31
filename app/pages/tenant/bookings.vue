<script setup lang="ts">
import { useAuthStore } from '~/store/auth';
import { useRentalStore } from '~/store/rental';

definePageMeta({
  layout: 'blank',
  middleware: ['tenant'],
});

const authStore = useAuthStore();
const rentalStore = useRentalStore();

const tenantBookings = computed(() =>
  authStore.user?.tenantId ? rentalStore.getBookingsByTenant(authStore.user.tenantId) : []
);

const filterStatus = ref('all');

const filteredBookings = computed(() => {
  if (filterStatus.value === 'all') return tenantBookings.value;
  return tenantBookings.value.filter(b => b.status === filterStatus.value);
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);
};

const getVehicleName = (vehicleId: string) => {
  const vehicle = rentalStore.getVehicleById(vehicleId);
  return vehicle?.name || 'Unknown Vehicle';
};

const updateStatus = async (bookingId: string, status: 'confirmed' | 'completed' | 'cancelled') => {
  await rentalStore.updateBookingStatus(bookingId, status);
};

useHead({
  title: 'Bookings | Rentalmu Partner',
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
          <span class="text-sm text-slate-400">Booking Management</span>
        </div>
        <NuxtLink to="/tenant/dashboard" class="text-slate-400 hover:text-white">
          <i class="fa-solid fa-arrow-left mr-2"></i>Back to Dashboard
        </NuxtLink>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-6 py-8">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">Bookings</h1>
          <p class="text-slate-500">Manage customer reservations</p>
        </div>

        <!-- Filter -->
        <select
          v-model="filterStatus"
          class="px-4 py-2 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <!-- Bookings List -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div v-if="filteredBookings.length === 0" class="p-12 text-center text-slate-400">
          <i class="fa-solid fa-calendar-xmark text-5xl mb-4"></i>
          <h3 class="text-lg font-semibold text-slate-600 mb-2">No bookings found</h3>
          <p>Bookings will appear here when customers make reservations</p>
        </div>

        <div v-else class="divide-y divide-slate-100">
          <div v-for="booking in filteredBookings" :key="booking.id" class="p-6 hover:bg-slate-50">
            <div class="flex items-start justify-between gap-4">
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-2">
                  <span class="font-bold text-slate-900">{{ booking.id }}</span>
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

                <div class="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p class="text-slate-500">Vehicle</p>
                    <p class="font-medium text-slate-900">
                      {{ getVehicleName(booking.vehicleId) }}
                    </p>
                  </div>
                  <div>
                    <p class="text-slate-500">Customer</p>
                    <p class="font-medium text-slate-900">{{ booking.customerName }}</p>
                    <p class="text-slate-500 text-xs">{{ booking.customerEmail }}</p>
                  </div>
                  <div>
                    <p class="text-slate-500">Dates</p>
                    <p class="font-medium text-slate-900">
                      {{ booking.pickupDate }} → {{ booking.dropoffDate }}
                    </p>
                  </div>
                  <div>
                    <p class="text-slate-500">Total</p>
                    <p class="font-bold text-primary-500">{{ formatPrice(booking.totalPrice) }}</p>
                  </div>
                </div>
              </div>

              <!-- Actions -->
              <div v-if="booking.status === 'pending'" class="flex gap-2">
                <button
                  @click="updateStatus(booking.id, 'confirmed')"
                  class="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600"
                >
                  Confirm
                </button>
                <button
                  @click="updateStatus(booking.id, 'cancelled')"
                  class="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600"
                >
                  Cancel
                </button>
              </div>
              <div v-else-if="booking.status === 'confirmed'" class="flex gap-2">
                <button
                  @click="updateStatus(booking.id, 'completed')"
                  class="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600"
                >
                  Mark Complete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
