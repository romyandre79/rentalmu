// store/auth.ts
// Multi-tenant authentication store for Rentalmu
import { defineStore } from 'pinia';

export type UserRole = 'user' | 'tenant';

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  // For tenants only
  tenantId?: string;
  businessName?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  redirectUrl: string | null;
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    isAuthenticated: false,
    redirectUrl: null,
  }),

  getters: {
    isUser: state => state.user?.role === 'user',
    isTenant: state => state.user?.role === 'tenant',
    userName: state => state.user?.fullName || 'Guest',
  },

  actions: {
    // User login (customers)
    async loginUser(email: string, password: string): Promise<boolean> {
      // Demo: simulate API call
      await new Promise(r => setTimeout(r, 800));

      // Demo users
      if (email === 'user@demo.com' && password === 'demo123') {
        this.user = {
          id: 'user-1',
          email: 'user@demo.com',
          fullName: 'John Customer',
          phone: '+62 812 3456 7890',
          role: 'user',
        };
        this.isAuthenticated = true;
        return true;
      }
      return false;
    },

    // Tenant login (business owners)
    async loginTenant(email: string, password: string): Promise<boolean> {
      // Demo: simulate API call
      await new Promise(r => setTimeout(r, 800));

      // Demo tenants
      if (email === 'tenant@demo.com' && password === 'demo123') {
        this.user = {
          id: 'tenant-1',
          email: 'tenant@demo.com',
          fullName: 'Budi Rental',
          phone: '+62 821 1234 5678',
          role: 'tenant',
          tenantId: 'bali-rent-car',
          businessName: 'Bali Rent Car',
        };
        this.isAuthenticated = true;
        return true;
      }
      return false;
    },

    // User registration
    async registerUser(data: {
      email: string;
      fullName: string;
      phone: string;
      password: string;
    }): Promise<boolean> {
      await new Promise(r => setTimeout(r, 800));
      this.user = {
        id: 'user-' + Date.now(),
        email: data.email,
        fullName: data.fullName,
        phone: data.phone,
        role: 'user',
      };
      this.isAuthenticated = true;
      return true;
    },

    // Tenant registration
    async registerTenant(data: {
      email: string;
      fullName: string;
      phone: string;
      businessName: string;
      password: string;
    }): Promise<boolean> {
      await new Promise(r => setTimeout(r, 800));
      const tenantId = data.businessName.toLowerCase().replace(/\s+/g, '-');
      this.user = {
        id: 'tenant-' + Date.now(),
        email: data.email,
        fullName: data.fullName,
        phone: data.phone,
        role: 'tenant',
        tenantId,
        businessName: data.businessName,
      };
      this.isAuthenticated = true;
      return true;
    },

    logout() {
      this.user = null;
      this.isAuthenticated = false;
      this.redirectUrl = null;
    },

    setRedirectUrl(url: string | null) {
      this.redirectUrl = url;
    },

    getAndClearRedirectUrl(): string | null {
      const url = this.redirectUrl;
      this.redirectUrl = null;
      return url;
    },
  },
});
