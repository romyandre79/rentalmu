// middleware/tenant.ts
// Protect routes for tenant (business owners) only
import { useAuthStore } from '~/store/auth';

export default defineNuxtRouteMiddleware((_to, _from) => {
  const authStore = useAuthStore();

  if (!authStore.isAuthenticated) {
    return navigateTo('/tenant/login');
  }

  if (authStore.user?.role !== 'tenant') {
    return navigateTo('/');
  }
});
