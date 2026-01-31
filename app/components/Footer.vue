<template>
  <footer class="bg-slate-900 text-white py-12">
    <div class="max-w-6xl mx-auto px-4">
      <div class="grid md:grid-cols-4 gap-8">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
              <i class="fa-solid fa-car text-white"></i>
            </div>
            <span class="text-xl font-bold">Rental<span class="text-primary-500">mu</span></span>
          </div>
          <p class="text-slate-400 text-sm">
            Multi-tenant vehicle rental marketplace. Find the perfect ride for your journey.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-bold text-lg mb-4">Quick Links</h3>
          <ul class="space-y-2 text-slate-400">
            <li><NuxtLink to="/" class="hover:text-white transition-colors">Home</NuxtLink></li>
            <li>
              <NuxtLink to="/vehicles" class="hover:text-white transition-colors"
                >Vehicles</NuxtLink
              >
            </li>
            <li>
              <NuxtLink to="/auth/login" class="hover:text-white transition-colors">Login</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/tenant/register" class="hover:text-white transition-colors"
                >Become a Partner</NuxtLink
              >
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="font-bold text-lg mb-4">Contact</h3>
          <ul class="space-y-2 text-slate-400 text-sm">
            <li><i class="fa-solid fa-envelope mr-2"></i>support@rentalmu.com</li>
            <li><i class="fa-solid fa-phone mr-2"></i>+62 812 3456 7890</li>
            <li><i class="fa-solid fa-location-dot mr-2"></i>Bali, Indonesia</li>
          </ul>
        </div>

        <!-- Social -->
        <div>
          <h3 class="font-bold text-lg mb-4">Follow Us</h3>
          <div class="flex gap-4">
            <a
              href="#"
              class="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
            >
              <i class="fa-brands fa-facebook-f"></i>
            </a>
            <a
              href="#"
              class="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
            >
              <i class="fa-brands fa-instagram"></i>
            </a>
            <a
              href="#"
              class="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
            >
              <i class="fa-brands fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>

      <div class="border-t border-slate-800 mt-8 pt-8 text-center text-slate-500 text-sm">
        © 2026 Rentalmu. All rights reserved.
      </div>
    </div>
  </footer>
</template>
