<script setup lang="ts">
import { useAuthStore } from '~/store/auth';

const authStore = useAuthStore();
const router = useRouter();

const isLoading = ref(false);
const showPassword = ref(false);
const error = ref('');

const form = reactive({
  email: '',
  password: '',
});

const handleSubmit = async () => {
  error.value = '';

  if (!form.email || !form.password) {
    error.value = 'Please fill in all fields';
    return;
  }

  isLoading.value = true;

  const success = await authStore.loginTenant(form.email, form.password);

  if (success) {
    router.push('/tenant/dashboard');
  } else {
    error.value = 'Invalid email or password';
  }

  isLoading.value = false;
};

useHead({
  title: 'Partner Login | Rentalmu',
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
        <h1 class="text-2xl font-bold text-white">Partner Login</h1>
        <p class="text-slate-400">Manage your rental business</p>
      </div>

      <div class="bg-white rounded-2xl shadow-xl p-8">
        <!-- Demo Credentials -->
        <div class="mb-6 p-4 bg-green-50 rounded-xl text-sm">
          <p class="font-semibold text-green-700 mb-1">Demo Tenant Login:</p>
          <p class="text-green-600">Email: tenant@demo.com</p>
          <p class="text-green-600">Password: demo123</p>
        </div>

        <div
          v-if="error"
          class="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center gap-2"
        >
          <i class="fa-solid fa-circle-exclamation"></i>
          {{ error }}
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Business Email</label>
            <div class="relative">
              <input
                v-model="form.email"
                type="email"
                placeholder="business@email.com"
                class="w-full px-4 py-3.5 pl-11 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none"
              />
              <i
                class="fa-solid fa-store absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              ></i>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Password</label>
            <div class="relative">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter password"
                class="w-full px-4 py-3.5 pl-11 pr-11 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none"
              />
              <i
                class="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              ></i>
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
              </button>
            </div>
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full py-4 bg-gradient-to-r from-slate-800 to-slate-900 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50"
          >
            <span v-if="isLoading" class="flex items-center justify-center gap-2">
              <i class="fa-solid fa-spinner fa-spin"></i> Logging in...
            </span>
            <span v-else>Login to Dashboard</span>
          </button>
        </form>

        <p class="text-center text-slate-500 text-sm mt-6">
          New partner?
          <NuxtLink to="/tenant/register" class="text-primary-500 font-semibold hover:underline"
            >Register your business</NuxtLink
          >
        </p>
      </div>

      <p class="text-center text-slate-400 text-sm mt-6">
        Customer account?
        <NuxtLink to="/auth/login" class="text-primary-500 font-semibold hover:underline"
          >Login here</NuxtLink
        >
      </p>
    </div>
  </div>
</template>
