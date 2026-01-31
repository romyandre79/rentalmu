// composables/useApi.ts
// Secure API composable with CSRF protection and error handling

export const useApi = () => {
  const config = useRuntimeConfig();
  const baseURL = config.public.apiBaseUrl;

  // Generate CSRF token
  const generateCsrfToken = () => {
    const array = new Uint8Array(32);
    if (typeof window !== 'undefined' && window.crypto) {
      window.crypto.getRandomValues(array);
    }
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  };

  // Sanitize input to prevent XSS
  const sanitize = (input: string): string => {
    return input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  };

  // Validate email format
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Secure fetch wrapper
  const secureFetch = async <T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<{ data: T | null; error: string | null }> => {
    try {
      const csrfToken = generateCsrfToken();

      const response = await $fetch<T>(endpoint, {
        baseURL,
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken,
          ...options.headers,
        },
      });

      return { data: response, error: null };
    } catch (err: unknown) {
      console.error('API Error:', err);
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      return {
        data: null,
        error: errorMessage,
      };
    }
  };

  return {
    baseURL,
    sanitize,
    isValidEmail,
    secureFetch,
    generateCsrfToken,
  };
};
