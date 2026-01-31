// composables/useSecurity.ts
// Security utilities for the application

export const useSecurity = () => {
  // Password strength validation
  const validatePassword = (password: string): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];

    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }

    return { valid: errors.length === 0, errors };
  };

  // Validate phone number (Indonesian format)
  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{7,10}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  // Rate limiting helper (client-side)
  const createRateLimiter = (maxAttempts: number, windowMs: number) => {
    let attempts = 0;
    let windowStart = Date.now();

    return {
      attempt: (): boolean => {
        const now = Date.now();

        // Reset window if expired
        if (now - windowStart >= windowMs) {
          attempts = 0;
          windowStart = now;
        }

        attempts++;
        return attempts <= maxAttempts;
      },

      reset: () => {
        attempts = 0;
        windowStart = Date.now();
      },

      getRemainingAttempts: (): number => {
        return Math.max(0, maxAttempts - attempts);
      },
    };
  };

  // XSS-safe HTML encoding
  const encodeHtml = (str: string): string => {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  };

  // Secure random string generator
  const generateSecureId = (length = 16): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';

    if (typeof window !== 'undefined' && window.crypto) {
      const array = new Uint32Array(length);
      window.crypto.getRandomValues(array);
      for (let i = 0; i < length; i++) {
        result += chars[array[i] % chars.length];
      }
    } else {
      // Fallback for server-side
      for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
    }

    return result;
  };

  // Validate URL (prevent open redirect)
  const isValidRedirectUrl = (url: string): boolean => {
    // Only allow relative URLs or same-origin
    if (url.startsWith('/') && !url.startsWith('//')) {
      return true;
    }

    try {
      const urlObj = new URL(url, window.location.origin);
      return urlObj.origin === window.location.origin;
    } catch {
      return false;
    }
  };

  return {
    validatePassword,
    validatePhone,
    createRateLimiter,
    encodeHtml,
    generateSecureId,
    isValidRedirectUrl,
  };
};
