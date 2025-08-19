import { useEffect } from 'react';

interface SEOConfig {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url: string;
  type?: string;
}

export const useDynamicSEO = (config: SEOConfig) => {
  useEffect(() => {
    // Mise à jour des métadonnées standard
    document.title = `${config.title} | Protein.tn`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', config.description);
    if (config.keywords?.length) {
      document.querySelector('meta[name="keywords"]')?.setAttribute('content', config.keywords.join(', '));
    }

    // Mise à jour des balises OpenGraph
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', config.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', config.description);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', config.url);
    document.querySelector('meta[property="og:type"]')?.setAttribute('content', config.type || 'website');
    if (config.image) {
      document.querySelector('meta[property="og:image"]')?.setAttribute('content', config.image);
    }

    // Mise à jour des balises Twitter Card
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', config.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', config.description);
    if (config.image) {
      document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', config.image);
    }

    // Mise à jour de la balise canonique
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', config.url);
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = config.url;
      document.head.appendChild(link);
    }
  }, [config]);
};
