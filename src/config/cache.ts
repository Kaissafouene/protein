export const CACHE_CONFIG = {
  // Durées de cache en secondes
  staticAssets: {
    maxAge: 31536000, // 1 an
    staleWhileRevalidate: 86400, // 1 jour
  },
  
  dynamicPages: {
    maxAge: 3600, // 1 heure
    staleWhileRevalidate: 7200, // 2 heures
  },
  
  api: {
    default: {
      maxAge: 60, // 1 minute
      staleWhileRevalidate: 300, // 5 minutes
    },
    products: {
      maxAge: 1800, // 30 minutes
      staleWhileRevalidate: 3600, // 1 heure
    },
    categories: {
      maxAge: 3600, // 1 heure
      staleWhileRevalidate: 7200, // 2 heures
    },
  },
  
  // Types de contenu à mettre en cache
  cacheableContentTypes: [
    'text/html',
    'text/css',
    'text/javascript',
    'application/javascript',
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'image/svg+xml',
    'font/woff',
    'font/woff2',
  ],
  
  // Patterns d'URL à ne pas mettre en cache
  noCachePatterns: [
    /^\\/api\\/auth/,
    /^\\/api\\/checkout/,
    /^\\/api\\/user/,
    /^\\/admin/,
  ],
  
  // En-têtes de cache pour différents types de contenu
  getCacheHeaders: (type: 'static' | 'dynamic' | 'api') => {
    switch (type) {
      case 'static':
        return {
          'Cache-Control': `public, max-age=${CACHE_CONFIG.staticAssets.maxAge}, s-maxage=${CACHE_CONFIG.staticAssets.maxAge}, stale-while-revalidate=${CACHE_CONFIG.staticAssets.staleWhileRevalidate}`,
        };
      case 'dynamic':
        return {
          'Cache-Control': `public, max-age=${CACHE_CONFIG.dynamicPages.maxAge}, s-maxage=${CACHE_CONFIG.dynamicPages.maxAge}, stale-while-revalidate=${CACHE_CONFIG.dynamicPages.staleWhileRevalidate}`,
        };
      case 'api':
        return {
          'Cache-Control': `public, max-age=${CACHE_CONFIG.api.default.maxAge}, s-maxage=${CACHE_CONFIG.api.default.maxAge}, stale-while-revalidate=${CACHE_CONFIG.api.default.staleWhileRevalidate}`,
        };
    }
  },
  
  // Fonction pour vérifier si une URL doit être mise en cache
  shouldCache: (url: string): boolean => {
    return !CACHE_CONFIG.noCachePatterns.some(pattern => pattern.test(url));
  },
};
