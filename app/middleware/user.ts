// middleware/user.ts
// Protect routes for authenticated users only
import { useAuthStore } from '~/store/auth';

export default defineNuxtRouteMiddleware((to, _from) => {
  const authStore = useAuthStore();

  if (!authStore.isAuthenticated) {
    authStore.setRedirectUrl(to.fullPath);
    return navigateTo('/auth/login');
  }
});
