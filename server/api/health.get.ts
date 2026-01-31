// server/api/health.get.ts
// Health check endpoint

export default defineEventHandler(() => {
  const config = useRuntimeConfig();

  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: config.public.env,
    version: '1.0.0',
  };
});
