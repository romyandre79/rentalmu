// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss', '@nuxt/eslint'],

  // Runtime configuration
  runtimeConfig: {
    // Private keys (only available on server-side)
    secretKey: process.env.NUXT_SECRET_KEY || 'default-dev-secret',
    sessionSecret: process.env.NUXT_SESSION_SECRET || 'session-secret',
    rateLimitMax: parseInt(process.env.NUXT_RATE_LIMIT_MAX || '100'),
    rateLimitWindowMs: parseInt(process.env.NUXT_RATE_LIMIT_WINDOW_MS || '60000'),

    // Public keys (exposed to client-side)
    public: {
      appName: process.env.NUXT_PUBLIC_APP_NAME || 'Rentalmu',
      appUrl: process.env.NUXT_PUBLIC_APP_URL || 'http://localhost:3001',
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api',
      env: process.env.NUXT_PUBLIC_ENV || 'development',
    },
  },

  app: {
    head: {
      title: 'Rentalmu - Vehicle Rental Marketplace',
      meta: [
        {
          name: 'description',
          content:
            'Multi-tenant vehicle rental platform. Rent cars, motorcycles, and vans from trusted local providers.',
        },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // Security headers
        { 'http-equiv': 'X-Content-Type-Options', content: 'nosniff' },
        { 'http-equiv': 'X-Frame-Options', content: 'SAMEORIGIN' },
        { 'http-equiv': 'X-XSS-Protection', content: '1; mode=block' },
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
        },
        { rel: 'stylesheet', href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
        },
      ],
    },
  },

  // Let Tailwind handle all CSS
  tailwindcss: {
    cssPath: ['~/assets/css/tailwind.css', { injectPosition: 'first' }],
    configPath: 'tailwind.config',
  },

  // ESLint configuration
  eslint: {
    config: {
      standalone: false,
    },
  },

  // Nitro server configuration for security
  nitro: {
    routeRules: {
      // Apply security headers to all routes
      '/**': {
        headers: {
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'SAMEORIGIN',
          'X-XSS-Protection': '1; mode=block',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
          'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self)',
        },
      },
      // API routes with stricter security
      '/api/**': {
        cors: true,
        headers: {
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      },
    },
  },

  // Vite configuration - allow external hosts (ngrok, etc.)
  vite: {
    server: {
      allowedHosts: true, // Allow all hosts
    },
  },
});
