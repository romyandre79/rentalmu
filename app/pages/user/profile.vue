<script setup lang="ts">
import { useAuthStore } from '~/store/auth';
import { useRentalStore } from '~/store/rental';

const authStore = useAuthStore();
const rentalStore = useRentalStore();
const router = useRouter();

// Redirect if not logged in
onMounted(() => {
  if (!authStore.isAuthenticated) {
    authStore.setRedirectUrl('/user/profile');
    router.push('/auth/login');
  }
});

const userBookings = computed(() =>
  authStore.user ? rentalStore.getBookingsByUser(authStore.user.id) : []
);

const form = reactive({
  fullName: authStore.user?.fullName || '',
  email: authStore.user?.email || '',
  phone: authStore.user?.phone || '',
});

const isEditing = ref(false);
const isSaving = ref(false);

const saveProfile = async () => {
  isSaving.value = true;
  await new Promise(r => setTimeout(r, 800));
  // In real app, call API here
  if (authStore.user) {
    authStore.user.fullName = form.fullName;
    authStore.user.phone = form.phone;
  }
  isSaving.value = false;
  isEditing.value = false;
};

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

useHead({
  title: 'My Profile | Rentalmu',
});
</script>

<template>
  <div class="pt-4 min-h-screen bg-slate-50">
    <div class="max-w-4xl mx-auto px-4 py-8">
      <h1 class="text-2xl font-bold text-slate-900 mb-8">My Account</h1>

      <div class="grid lg:grid-cols-3 gap-6">
        <!-- Profile Card -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div
              class="w-24 h-24 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-4"
            >
              <span class="text-3xl font-bold text-primary-500">{{
                authStore.user?.fullName?.charAt(0) || 'U'
              }}</span>
            </div>
            <h2 class="font-bold text-lg text-slate-900">{{ authStore.user?.fullName }}</h2>
            <p class="text-slate-500 text-sm">{{ authStore.user?.email }}</p>
            <div class="mt-4 pt-4 border-t border-slate-100">
              <div class="text-2xl font-bold text-primary-500">{{ userBookings.length }}</div>
              <div class="text-sm text-slate-500">Total Bookings</div>
            </div>
          </div>
        </div>

        <!-- Profile Form -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-2xl shadow-lg p-6">
            <div class="flex items-center justify-between mb-6">
              <h2 class="font-bold text-lg text-slate-900">Profile Details</h2>
              <button
                v-if="!isEditing"
                @click="isEditing = true"
                class="text-primary-500 hover:underline text-sm"
              >
                Edit
              </button>
            </div>

            <div class="space-y-4">
              <div>
                <label class="block text-sm text-slate-600 mb-2">Full Name</label>
                <input
                  v-model="form.fullName"
                  :disabled="!isEditing"
                  type="text"
                  class="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none disabled:bg-slate-50 focus:border-primary-500"
                />
              </div>
              <div>
                <label class="block text-sm text-slate-600 mb-2">Email</label>
                <input
                  v-model="form.email"
                  disabled
                  type="email"
                  class="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none bg-slate-50"
                />
                <p class="text-xs text-slate-400 mt-1">Email cannot be changed</p>
              </div>
              <div>
                <label class="block text-sm text-slate-600 mb-2">Phone</label>
                <input
                  v-model="form.phone"
                  :disabled="!isEditing"
                  type="tel"
                  class="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none disabled:bg-slate-50 focus:border-primary-500"
                />
              </div>

              <div v-if="isEditing" class="flex gap-3 pt-4">
                <button
                  @click="saveProfile"
                  :disabled="isSaving"
                  class="px-6 py-3 bg-primary-500 text-white font-semibold rounded-xl disabled:opacity-50"
                >
                  {{ isSaving ? 'Saving...' : 'Save Changes' }}
                </button>
                <button
                  @click="isEditing = false"
                  class="px-6 py-3 text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>

          <!-- Booking History -->
          <div class="bg-white rounded-2xl shadow-lg p-6 mt-6">
            <h2 class="font-bold text-lg text-slate-900 mb-4">My Bookings</h2>

            <div v-if="userBookings.length === 0" class="text-center py-8 text-slate-400">
              <i class="fa-solid fa-calendar-xmark text-4xl mb-2"></i>
              <p>No bookings yet</p>
              <NuxtLink to="/vehicles" class="mt-4 inline-block text-primary-500 hover:underline">
                Browse vehicles
              </NuxtLink>
            </div>

            <div v-else class="space-y-4">
              <div
                v-for="booking in userBookings"
                :key="booking.id"
                class="p-4 border border-slate-200 rounded-xl"
              >
                <div class="flex items-start justify-between">
                  <div>
                    <div class="font-bold text-slate-900">
                      {{ getVehicleName(booking.vehicleId) }}
                    </div>
                    <div class="text-sm text-slate-500 mt-1">
                      {{ booking.pickupDate }} → {{ booking.dropoffDate }}
                    </div>
                    <div class="text-primary-500 font-semibold mt-2">
                      {{ formatPrice(booking.totalPrice) }}
                    </div>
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
                <div class="mt-3 text-xs text-slate-400">Ref: {{ booking.id }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
