// server/middleware/security.ts
// Server-side security middleware

export default defineEventHandler(event => {
  // Get runtime config
  const config = useRuntimeConfig();

  // Skip for static assets
  const url = getRequestURL(event);
  if (url.pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot)$/)) {
    return;
  }

  // Add security headers
  setResponseHeaders(event, {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self)',
  });

  // Add CSP header for production
  if (config.public.env === 'production') {
    setResponseHeader(
      event,
      'Content-Security-Policy',
      "default-src 'self'; " +
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'; " +
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com https://unpkg.com; " +
        "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com; " +
        "img-src 'self' data: https: blob:; " +
        "connect-src 'self' https://api.rentalmu.com; " +
        "frame-ancestors 'self';"
    );
  }

  // Block common attack patterns in URL
  const suspiciousPatterns = [
    /\.\.\//, // Path traversal
    /<script/i, // XSS attempt
    /javascript:/i, // JavaScript protocol
    /vbscript:/i, // VBScript protocol
    /data:/i, // Data protocol (when suspicious)
    /onload=/i, // Event handler injection
    /onerror=/i, // Event handler injection
  ];

  const path = url.pathname + url.search;
  for (const pattern of suspiciousPatterns) {
    if (pattern.test(path)) {
      setResponseStatus(event, 400);
      return { error: 'Bad Request' };
    }
  }
});
