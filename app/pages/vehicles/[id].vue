<script setup lang="ts">
import { useRentalStore } from '~/store/rental';
import { useAuthStore } from '~/store/auth';

const route = useRoute();
const router = useRouter();
const rentalStore = useRentalStore();
const authStore = useAuthStore();

const vehicleId = route.params.id as string;
const vehicle = computed(() => rentalStore.getVehicleById(vehicleId));
const tenant = computed(() =>
  vehicle.value ? rentalStore.getTenantById(vehicle.value.tenantId) : null
);

const booking = ref({
  pickupDate: '',
  pickupTime: '09:00',
  dropoffDate: '',
  withDriver: false,
  fullName: '',
  email: '',
  phone: '',
});

const isBooking = ref(false);
const bookingComplete = ref(false);
const bookingRef = ref('');

// Prefill user data
onMounted(() => {
  if (authStore.isAuthenticated && authStore.user) {
    booking.value.fullName = authStore.user.fullName;
    booking.value.email = authStore.user.email;
    booking.value.phone = authStore.user.phone || '';
  }
});

watch(
  () => authStore.isAuthenticated,
  isAuth => {
    if (isAuth && authStore.user) {
      booking.value.fullName = authStore.user.fullName;
      booking.value.email = authStore.user.email;
      booking.value.phone = authStore.user.phone || '';
    }
  }
);

const days = computed(() => {
  if (!booking.value.pickupDate || !booking.value.dropoffDate) return 1;
  const diff =
    new Date(booking.value.dropoffDate).getTime() - new Date(booking.value.pickupDate).getTime();
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
});

const driverFee = computed(() => (booking.value.withDriver ? 200000 * days.value : 0));
const totalPrice = computed(() =>
  vehicle.value ? vehicle.value.price * days.value + driverFee.value : 0
);

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);
};

const confirmBooking = async () => {
  // Check auth
  if (!authStore.isAuthenticated) {
    authStore.setRedirectUrl(route.fullPath);
    router.push('/auth/login');
    return;
  }

  if (
    !booking.value.fullName ||
    !booking.value.email ||
    !booking.value.pickupDate ||
    !booking.value.dropoffDate
  ) {
    alert('Please fill in all required fields');
    return;
  }

  isBooking.value = true;

  const id = await rentalStore.createBooking({
    vehicleId: vehicleId,
    userId: authStore.user!.id,
    tenantId: vehicle.value!.tenantId,
    pickupDate: booking.value.pickupDate,
    dropoffDate: booking.value.dropoffDate,
    pickupTime: booking.value.pickupTime,
    withDriver: booking.value.withDriver,
    totalPrice: totalPrice.value,
    status: 'pending',
    customerName: booking.value.fullName,
    customerEmail: booking.value.email,
    customerPhone: booking.value.phone,
  });

  bookingRef.value = id;
  bookingComplete.value = true;
  isBooking.value = false;
};

const goBack = () => router.push('/vehicles');

useHead({
  title: computed(() => (vehicle.value ? `${vehicle.value.name} | Rentalmu` : 'Vehicle Details')),
});
</script>

<template>
  <div class="pt-4">
    <div v-if="vehicle">
      <!-- Hero Image -->
      <section class="relative h-64 md:h-80">
        <img :src="vehicle.image" :alt="vehicle.name" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
        <div class="absolute bottom-0 left-0 right-0 p-6">
          <div class="max-w-4xl mx-auto">
            <button
              @click="goBack"
              class="text-white/80 hover:text-white mb-3 flex items-center gap-2"
            >
              <i class="fa-solid fa-arrow-left"></i> Back
            </button>
            <h1 class="text-2xl md:text-4xl font-bold text-white">{{ vehicle.name }}</h1>
            <p v-if="tenant" class="text-primary-300">{{ tenant.name }}</p>
          </div>
        </div>
      </section>

      <div class="max-w-4xl mx-auto px-4 py-8">
        <!-- Booking Complete -->
        <div v-if="bookingComplete" class="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div
            class="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center"
          >
            <i class="fa-solid fa-check text-4xl text-green-500"></i>
          </div>
          <h2 class="text-2xl font-bold text-slate-900 mb-2">Booking Submitted!</h2>
          <p class="text-slate-600 mb-4">Your booking is pending confirmation from the provider.</p>
          <div class="bg-slate-50 rounded-xl p-4 mb-6 inline-block">
            <p class="text-sm text-slate-500">Booking Reference</p>
            <p class="text-2xl font-bold text-primary-500">{{ bookingRef }}</p>
          </div>
          <p class="text-sm text-slate-500 mb-6">
            Confirmation will be sent to {{ booking.email }}
          </p>
          <NuxtLink
            to="/vehicles"
            class="px-6 py-3 bg-primary-500 text-white font-semibold rounded-xl"
          >
            Browse More Vehicles
          </NuxtLink>
        </div>

        <!-- Booking Form -->
        <div v-else class="grid lg:grid-cols-3 gap-6">
          <!-- Left: Details -->
          <div class="lg:col-span-2 space-y-6">
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <div class="flex items-center gap-4 mb-4">
                <div class="flex items-center gap-1">
                  <i class="fa-solid fa-star text-yellow-400"></i>
                  <span class="font-bold">{{ vehicle.rating }}</span>
                </div>
              </div>
              <p class="text-slate-600 mb-4">{{ vehicle.description }}</p>

              <div class="flex gap-6 text-sm text-slate-600 mb-4">
                <span><i class="fa-solid fa-user mr-2"></i>{{ vehicle.seats }} seats</span>
                <span><i class="fa-solid fa-gear mr-2"></i>{{ vehicle.transmission }}</span>
                <span><i class="fa-solid fa-gas-pump mr-2"></i>{{ vehicle.fuel }}</span>
              </div>

              <h3 class="font-bold text-slate-900 mb-3">Features</h3>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="f in vehicle.features"
                  :key="f"
                  class="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-full text-sm"
                >
                  {{ f }}
                </span>
              </div>
            </div>

            <!-- Booking Details -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <h2 class="font-bold text-lg text-slate-900 mb-4">Rental Details</h2>
              <div class="grid md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm text-slate-600 mb-2">Pickup Date *</label>
                  <input
                    v-model="booking.pickupDate"
                    type="date"
                    class="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-primary-500"
                  />
                </div>
                <div>
                  <label class="block text-sm text-slate-600 mb-2">Pickup Time</label>
                  <input
                    v-model="booking.pickupTime"
                    type="time"
                    class="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-primary-500"
                  />
                </div>
                <div>
                  <label class="block text-sm text-slate-600 mb-2">Drop-off Date *</label>
                  <input
                    v-model="booking.dropoffDate"
                    type="date"
                    class="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-primary-500"
                  />
                </div>
                <div class="flex items-center">
                  <label class="flex items-center gap-3 cursor-pointer">
                    <input
                      v-model="booking.withDriver"
                      type="checkbox"
                      class="w-5 h-5 rounded accent-primary-500"
                    />
                    <span class="text-slate-700">With Driver (+IDR 200K/day)</span>
                  </label>
                </div>
                <div class="md:col-span-2">
                  <label class="block text-sm text-slate-600 mb-2">Full Name *</label>
                  <input
                    v-model="booking.fullName"
                    type="text"
                    placeholder="Your full name"
                    class="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-primary-500"
                  />
                </div>
                <div>
                  <label class="block text-sm text-slate-600 mb-2">Email *</label>
                  <input
                    v-model="booking.email"
                    type="email"
                    placeholder="your@email.com"
                    class="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-primary-500"
                  />
                </div>
                <div>
                  <label class="block text-sm text-slate-600 mb-2">Phone</label>
                  <input
                    v-model="booking.phone"
                    type="tel"
                    placeholder="+62 xxx"
                    class="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-primary-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Price Summary -->
          <div class="lg:col-span-1">
            <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <div class="text-center mb-4">
                <div class="text-3xl font-bold text-primary-500">
                  {{ formatPrice(vehicle.price) }}
                </div>
                <span class="text-slate-500 text-sm">/day</span>
              </div>

              <div class="space-y-3 mb-4 border-t pt-4">
                <div class="flex justify-between text-slate-600">
                  <span>{{ days }} day(s)</span>
                  <span>{{ formatPrice(vehicle.price * days) }}</span>
                </div>
                <div v-if="booking.withDriver" class="flex justify-between text-slate-600">
                  <span>Driver ({{ days }} days)</span>
                  <span>{{ formatPrice(driverFee) }}</span>
                </div>
                <div class="border-t pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span class="text-primary-500">{{ formatPrice(totalPrice) }}</span>
                </div>
              </div>

              <button
                @click="confirmBooking"
                :disabled="isBooking"
                class="w-full py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold rounded-xl shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <i v-if="isBooking" class="fa-solid fa-spinner fa-spin"></i>
                {{ isBooking ? 'Processing...' : 'Book Now' }}
              </button>

              <p class="text-xs text-slate-500 text-center mt-4">
                <i class="fa-solid fa-shield-check mr-1"></i>
                Free cancellation 24h before pickup
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Not Found -->
    <div v-else class="text-center py-20">
      <i class="fa-solid fa-car-side text-6xl text-slate-300 mb-4"></i>
      <h2 class="text-2xl font-bold text-slate-700 mb-2">Vehicle Not Found</h2>
      <NuxtLink to="/vehicles" class="text-primary-500 hover:underline"
        >Browse all vehicles</NuxtLink
      >
    </div>
  </div>
</template>
