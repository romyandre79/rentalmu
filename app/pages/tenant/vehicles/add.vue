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

const isSubmitting = ref(false);

const form = reactive({
  name: '',
  category: 'car' as 'car' | 'motorcycle' | 'van' | 'luxury',
  image: '',
  seats: 5,
  transmission: 'Automatic' as 'Automatic' | 'Manual',
  fuel: 'Petrol' as 'Petrol' | 'Diesel' | 'Electric',
  price: 0,
  description: '',
  features: '',
  lat: -8.7225,
  lng: 115.1689,
});

const categories = [
  { value: 'car', label: 'Car' },
  { value: 'motorcycle', label: 'Motorcycle' },
  { value: 'van', label: 'Van' },
  { value: 'luxury', label: 'Luxury' },
];

const transmissions = ['Automatic', 'Manual'];
const fuels = ['Petrol', 'Diesel', 'Electric'];

const handleSubmit = async () => {
  if (!form.name || !form.price) {
    alert('Please fill in required fields');
    return;
  }

  isSubmitting.value = true;

  const featuresArray = form.features
    .split(',')
    .map(f => f.trim())
    .filter(f => f);

  await rentalStore.addVehicle({
    tenantId: authStore.user!.tenantId!,
    name: form.name,
    category: form.category,
    image: form.image || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
    seats: form.seats,
    transmission: form.transmission,
    fuel: form.fuel,
    price: form.price,
    rating: 4.5,
    features: featuresArray.length ? featuresArray : ['AC', 'Bluetooth'],
    description: form.description || `${form.name} available for rent.`,
    lat: form.lat,
    lng: form.lng,
    available: true,
  });

  router.push('/tenant/vehicles');
};

useHead({
  title: 'Add Vehicle | Rentalmu Partner',
});
</script>

<template>
  <div class="min-h-screen bg-slate-100">
    <!-- Header -->
    <header class="bg-slate-900 text-white py-4 px-6">
      <div class="max-w-4xl mx-auto flex items-center justify-between">
        <div class="flex items-center gap-4">
          <NuxtLink to="/tenant/dashboard" class="flex items-center gap-2">
            <div class="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
              <i class="fa-solid fa-car"></i>
            </div>
            <span class="text-xl font-bold">Rental<span class="text-primary-500">mu</span></span>
          </NuxtLink>
        </div>
        <NuxtLink to="/tenant/vehicles" class="text-slate-400 hover:text-white">
          <i class="fa-solid fa-arrow-left mr-2"></i>Back to Vehicles
        </NuxtLink>
      </div>
    </header>

    <div class="max-w-4xl mx-auto px-6 py-8">
      <h1 class="text-2xl font-bold text-slate-900 mb-6">Add New Vehicle</h1>

      <form @submit.prevent="handleSubmit" class="bg-white rounded-2xl shadow-lg p-8">
        <div class="grid md:grid-cols-2 gap-6">
          <!-- Vehicle Name -->
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-slate-700 mb-2">Vehicle Name *</label>
            <input
              v-model="form.name"
              type="text"
              placeholder="e.g., Toyota Avanza 2023"
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <!-- Category -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Category *</label>
            <select
              v-model="form.category"
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            >
              <option v-for="cat in categories" :key="cat.value" :value="cat.value">
                {{ cat.label }}
              </option>
            </select>
          </div>

          <!-- Seats -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Number of Seats</label>
            <input
              v-model.number="form.seats"
              type="number"
              min="1"
              max="50"
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <!-- Transmission -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Transmission</label>
            <select
              v-model="form.transmission"
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            >
              <option v-for="t in transmissions" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>

          <!-- Fuel -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Fuel Type</label>
            <select
              v-model="form.fuel"
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            >
              <option v-for="f in fuels" :key="f" :value="f">{{ f }}</option>
            </select>
          </div>

          <!-- Price -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2"
              >Price per Day (IDR) *</label
            >
            <input
              v-model.number="form.price"
              type="number"
              min="0"
              step="10000"
              placeholder="e.g., 350000"
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <!-- Image URL -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Image URL</label>
            <input
              v-model="form.image"
              type="url"
              placeholder="https://..."
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <!-- Description -->
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea
              v-model="form.description"
              rows="3"
              placeholder="Describe your vehicle..."
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none resize-none"
            ></textarea>
          </div>

          <!-- Features -->
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-slate-700 mb-2"
              >Features (comma separated)</label
            >
            <input
              v-model="form.features"
              type="text"
              placeholder="e.g., AC, Bluetooth, USB Charging, GPS"
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <!-- Location (simplified) -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Latitude</label>
            <input
              v-model.number="form.lat"
              type="number"
              step="0.0001"
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Longitude</label>
            <input
              v-model.number="form.lng"
              type="number"
              step="0.0001"
              class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>
        </div>

        <div class="mt-8 flex gap-4">
          <button
            type="submit"
            :disabled="isSubmitting"
            class="px-8 py-4 bg-primary-500 text-white font-bold rounded-xl shadow-lg hover:bg-primary-600 disabled:opacity-50"
          >
            {{ isSubmitting ? 'Adding...' : 'Add Vehicle' }}
          </button>
          <NuxtLink
            to="/tenant/vehicles"
            class="px-8 py-4 text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            Cancel
          </NuxtLink>
        </div>
      </form>
    </div>
  </div>
</template>
