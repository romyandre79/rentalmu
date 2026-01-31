// store/rental.ts
// Vehicle and booking data store with demo data
import { defineStore } from 'pinia';

export interface Tenant {
  id: string;
  name: string;
  logo?: string;
  location: string;
  rating: number;
  reviews: number;
  lat: number;
  lng: number;
}

export interface Vehicle {
  id: string;
  tenantId: string;
  name: string;
  category: 'car' | 'motorcycle' | 'van' | 'luxury';
  image: string;
  seats: number;
  transmission: 'Automatic' | 'Manual';
  fuel: 'Petrol' | 'Diesel' | 'Electric';
  price: number;
  rating: number;
  features: string[];
  description: string;
  lat: number;
  lng: number;
  available: boolean;
}

export interface Booking {
  id: string;
  vehicleId: string;
  userId: string;
  tenantId: string;
  pickupDate: string;
  dropoffDate: string;
  pickupTime: string;
  withDriver: boolean;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

interface RentalState {
  tenants: Tenant[];
  vehicles: Vehicle[];
  bookings: Booking[];
}

// Demo Tenants
const demoTenants: Tenant[] = [
  {
    id: 'bali-rent-car',
    name: 'Bali Rent Car',
    location: 'Kuta, Bali',
    rating: 4.8,
    reviews: 234,
    lat: -8.7225,
    lng: 115.1689,
  },
  {
    id: 'scooter-bali',
    name: 'Scooter Bali',
    location: 'Seminyak, Bali',
    rating: 4.7,
    reviews: 156,
    lat: -8.69,
    lng: 115.1554,
  },
  {
    id: 'premium-cars',
    name: 'Premium Cars Bali',
    location: 'Nusa Dua, Bali',
    rating: 4.9,
    reviews: 89,
    lat: -8.8007,
    lng: 115.2283,
  },
];

// Demo Vehicles
const demoVehicles: Vehicle[] = [
  {
    id: 'v1',
    tenantId: 'bali-rent-car',
    name: 'Toyota Avanza',
    category: 'car',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
    seats: 7,
    transmission: 'Automatic',
    fuel: 'Petrol',
    price: 350000,
    rating: 4.8,
    features: ['AC', 'Bluetooth', 'USB', 'GPS'],
    description: 'Perfect family MPV for comfortable trips around Bali.',
    lat: -8.7225,
    lng: 115.1689,
    available: true,
  },
  {
    id: 'v2',
    tenantId: 'scooter-bali',
    name: 'Honda PCX 160',
    category: 'motorcycle',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    seats: 2,
    transmission: 'Automatic',
    fuel: 'Petrol',
    price: 100000,
    rating: 4.7,
    features: ['Helmet', 'Phone Holder', 'Storage'],
    description: 'Premium scooter for exploring Bali with style.',
    lat: -8.69,
    lng: 115.1554,
    available: true,
  },
  {
    id: 'v3',
    tenantId: 'premium-cars',
    name: 'Toyota Innova',
    category: 'car',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800',
    seats: 7,
    transmission: 'Automatic',
    fuel: 'Diesel',
    price: 550000,
    rating: 4.9,
    features: ['AC', 'Leather Seats', 'GPS', 'Camera'],
    description: 'Spacious and powerful SUV for any adventure.',
    lat: -8.8007,
    lng: 115.2283,
    available: true,
  },
  {
    id: 'v4',
    tenantId: 'bali-rent-car',
    name: 'Hiace Commuter',
    category: 'van',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800',
    seats: 16,
    transmission: 'Manual',
    fuel: 'Diesel',
    price: 850000,
    rating: 4.6,
    features: ['AC', 'Reclining Seats', 'Large Luggage'],
    description: 'Ideal for group travel and corporate events.',
    lat: -8.7225,
    lng: 115.1689,
    available: true,
  },
  {
    id: 'v5',
    tenantId: 'premium-cars',
    name: 'Mercedes E-Class',
    category: 'luxury',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    price: 2500000,
    rating: 4.9,
    features: ['Premium Sound', 'Leather', 'Sunroof', 'WiFi'],
    description: 'Experience luxury and sophistication.',
    lat: -8.8007,
    lng: 115.2283,
    available: true,
  },
  {
    id: 'v6',
    tenantId: 'scooter-bali',
    name: 'Yamaha NMAX',
    category: 'motorcycle',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800',
    seats: 2,
    transmission: 'Automatic',
    fuel: 'Petrol',
    price: 85000,
    rating: 4.8,
    features: ['Helmet', 'Phone Holder'],
    description: 'Fuel-efficient scooter for daily commuting.',
    lat: -8.69,
    lng: 115.1554,
    available: true,
  },
  {
    id: 'v7',
    tenantId: 'bali-rent-car',
    name: 'Honda Jazz',
    category: 'car',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    price: 300000,
    rating: 4.5,
    features: ['AC', 'Bluetooth', 'USB'],
    description: 'Compact city car with great fuel economy.',
    lat: -8.7225,
    lng: 115.1689,
    available: true,
  },
  {
    id: 'v8',
    tenantId: 'premium-cars',
    name: 'BMW X5',
    category: 'luxury',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Diesel',
    price: 3500000,
    rating: 4.9,
    features: ['Premium Sound', 'Panoramic Roof', 'Massage Seats'],
    description: 'Premium SUV with ultimate comfort.',
    lat: -8.8007,
    lng: 115.2283,
    available: true,
  },
];

export const useRentalStore = defineStore('rental', {
  state: (): RentalState => ({
    tenants: demoTenants,
    vehicles: demoVehicles,
    bookings: [],
  }),

  getters: {
    getVehicleById: state => (id: string) => state.vehicles.find(v => v.id === id),
    getTenantById: state => (id: string) => state.tenants.find(t => t.id === id),
    getVehiclesByTenant: state => (tenantId: string) =>
      state.vehicles.filter(v => v.tenantId === tenantId),
    getBookingsByTenant: state => (tenantId: string) =>
      state.bookings.filter(b => b.tenantId === tenantId),
    getBookingsByUser: state => (userId: string) => state.bookings.filter(b => b.userId === userId),
    availableVehicles: state => state.vehicles.filter(v => v.available),
  },

  actions: {
    filterVehicles(category: string, search: string) {
      let result = this.vehicles;

      if (category !== 'all') {
        result = result.filter(v => v.category === category);
      }

      if (search) {
        const q = search.toLowerCase();
        result = result.filter(
          v => v.name.toLowerCase().includes(q) || v.description.toLowerCase().includes(q)
        );
      }

      return result;
    },

    async createBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Promise<string> {
      await new Promise(r => setTimeout(r, 1000));
      const id = 'RM-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      const newBooking: Booking = {
        ...booking,
        id,
        createdAt: new Date().toISOString(),
      };
      this.bookings.unshift(newBooking);
      return id;
    },

    async updateBookingStatus(id: string, status: Booking['status']) {
      const booking = this.bookings.find(b => b.id === id);
      if (booking) {
        booking.status = status;
      }
    },

    // Tenant actions
    async addVehicle(vehicle: Omit<Vehicle, 'id'>) {
      const id = 'v' + Date.now();
      this.vehicles.push({ ...vehicle, id });
      return id;
    },

    async updateVehicle(id: string, updates: Partial<Vehicle>) {
      const index = this.vehicles.findIndex(v => v.id === id);
      if (index !== -1) {
        this.vehicles[index] = { ...this.vehicles[index], ...updates };
      }
    },

    async deleteVehicle(id: string) {
      this.vehicles = this.vehicles.filter(v => v.id !== id);
    },
  },
});
