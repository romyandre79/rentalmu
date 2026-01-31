<script setup lang="ts">
import { useAuthStore } from '~/store/auth';

const authStore = useAuthStore();
const route = useRoute();
const mobileMenuOpen = ref(false);

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Vehicles', to: '/vehicles' },
];

const isActive = (path: string) => route.path === path;
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-100 shadow-sm"
  >
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg"
          >
            <i class="fa-solid fa-car text-white text-lg"></i>
          </div>
          <span class="text-xl font-bold text-slate-900"
            >Rental<span class="text-primary-500">mu</span></span
          >
        </NuxtLink>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-8">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            :class="[
              'font-medium transition-colors',
              isActive(link.to) ? 'text-primary-500' : 'text-slate-600 hover:text-primary-500',
            ]"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <!-- Auth Buttons -->
        <div class="hidden md:flex items-center gap-4">
          <template v-if="authStore.isAuthenticated">
            <!-- User Menu -->
            <div class="flex items-center gap-3">
              <span class="text-sm text-slate-600">{{ authStore.userName }}</span>
              <NuxtLink
                :to="authStore.isTenant ? '/tenant/dashboard' : '/user/profile'"
                class="px-4 py-2 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors"
              >
                {{ authStore.isTenant ? 'Dashboard' : 'My Account' }}
              </NuxtLink>
              <button
                @click="authStore.logout"
                class="px-4 py-2 text-slate-600 hover:text-primary-500 transition-colors"
              >
                Logout
              </button>
            </div>
          </template>
          <template v-else>
            <NuxtLink
              to="/auth/login"
              class="text-slate-600 hover:text-primary-500 font-medium transition-colors"
            >
              Login
            </NuxtLink>
            <NuxtLink
              to="/tenant/login"
              class="text-primary-500 hover:text-primary-600 font-medium transition-colors"
            >
              For Business
            </NuxtLink>
          </template>
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden p-2 text-slate-600 hover:text-primary-500"
        >
          <i :class="mobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" class="text-xl"></i>
        </button>
      </div>

      <!-- Mobile Menu -->
      <Transition name="mobile-menu">
        <div v-if="mobileMenuOpen" class="md:hidden py-4 border-t border-slate-100">
          <nav class="flex flex-col gap-3">
            <NuxtLink
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              @click="mobileMenuOpen = false"
              :class="[
                'px-4 py-2 rounded-xl font-medium transition-colors',
                isActive(link.to)
                  ? 'bg-primary-50 text-primary-500'
                  : 'text-slate-600 hover:bg-slate-50',
              ]"
            >
              {{ link.label }}
            </NuxtLink>

            <div class="border-t border-slate-100 pt-3 mt-2">
              <template v-if="authStore.isAuthenticated">
                <NuxtLink
                  :to="authStore.isTenant ? '/tenant/dashboard' : '/user/profile'"
                  @click="mobileMenuOpen = false"
                  class="block px-4 py-2 text-primary-500 font-medium"
                >
                  {{ authStore.isTenant ? 'Dashboard' : 'My Account' }}
                </NuxtLink>
                <button
                  @click="
                    authStore.logout();
                    mobileMenuOpen = false;
                  "
                  class="block w-full text-left px-4 py-2 text-slate-600"
                >
                  Logout
                </button>
              </template>
              <template v-else>
                <NuxtLink
                  to="/auth/login"
                  @click="mobileMenuOpen = false"
                  class="block px-4 py-2 text-slate-600 font-medium"
                >
                  Login
                </NuxtLink>
                <NuxtLink
                  to="/tenant/login"
                  @click="mobileMenuOpen = false"
                  class="block px-4 py-2 text-primary-500 font-medium"
                >
                  For Business
                </NuxtLink>
              </template>
            </div>
          </nav>
        </div>
      </Transition>
    </div>
  </header>
</template>
