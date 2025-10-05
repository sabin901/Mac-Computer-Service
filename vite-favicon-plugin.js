// Vite plugin to handle favicon caching
export function faviconCachePlugin() {
  return {
    name: 'favicon-cache',
    configureServer(server) {
      server.middlewares.use('/favicon.ico', (req, res, next) => {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        next();
      });
    }
  };
}
