<script setup lang="ts">
import { useAuthStore } from '~/store/auth';

const authStore = useAuthStore();
const router = useRouter();

const isLoading = ref(false);
const error = ref('');

const form = reactive({
  businessName: '',
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
});

const handleSubmit = async () => {
  error.value = '';

  if (!form.businessName || !form.fullName || !form.email || !form.password) {
    error.value = 'Please fill in all required fields';
    return;
  }

  if (form.password !== form.confirmPassword) {
    error.value = 'Passwords do not match';
    return;
  }

  isLoading.value = true;

  const success = await authStore.registerTenant({
    fullName: form.fullName,
    email: form.email,
    phone: form.phone,
    businessName: form.businessName,
    password: form.password,
  });

  if (success) {
    router.push('/tenant/dashboard');
  } else {
    error.value = 'Registration failed';
  }

  isLoading.value = false;
};

useHead({
  title: 'Become a Partner | Rentalmu',
});
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-12 bg-slate-900">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-2 mb-6">
          <div
            class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg"
          >
            <i class="fa-solid fa-car text-white text-xl"></i>
          </div>
          <span class="text-2xl font-bold text-white"
            >Rental<span class="text-primary-500">mu</span></span
          >
        </NuxtLink>
        <h1 class="text-2xl font-bold text-white">Become a Partner</h1>
        <p class="text-slate-400">Start renting your vehicles today</p>
      </div>

      <div class="bg-white rounded-2xl shadow-xl p-8">
        <div
          v-if="error"
          class="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center gap-2"
        >
          <i class="fa-solid fa-circle-exclamation"></i>
          {{ error }}
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Business Name *</label>
            <input
              v-model="form.businessName"
              type="text"
              placeholder="Your rental business name"
              class="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Owner Name *</label>
            <input
              v-model="form.fullName"
              type="text"
              placeholder="Your full name"
              class="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Email *</label>
            <input
              v-model="form.email"
              type="email"
              placeholder="business@email.com"
              class="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Phone *</label>
            <input
              v-model="form.phone"
              type="tel"
              placeholder="+62 xxx"
              class="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Password *</label>
            <input
              v-model="form.password"
              type="password"
              placeholder="Create password"
              class="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Confirm Password *</label>
            <input
              v-model="form.confirmPassword"
              type="password"
              placeholder="Confirm password"
              class="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50"
          >
            <span v-if="isLoading" class="flex items-center justify-center gap-2">
              <i class="fa-solid fa-spinner fa-spin"></i> Creating account...
            </span>
            <span v-else>Register Business</span>
          </button>
        </form>

        <p class="text-center text-slate-500 text-sm mt-6">
          Already a partner?
          <NuxtLink to="/tenant/login" class="text-primary-500 font-semibold hover:underline"
            >Login</NuxtLink
          >
        </p>
      </div>
    </div>
  </div>
</template>
