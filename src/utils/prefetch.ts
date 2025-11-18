/**
 * Resource prefetching utilities for improved navigation performance
 */

/**
 * Prefetch a route component
 * @param routePath Path to the route module
 */
export const prefetchRoute = async (routePath: string): Promise<void> => {
  try {
    switch (routePath) {
      case '/categories':
        await import('../pages/CategoriesPage');
        break;
      case '/about':
        await import('../pages/AboutPage');
        break;
      case '/contact':
        await import('../pages/ContactPage');
        break;
      case '/search':
        await import('../pages/SearchResultsPage');
        break;
      default:
        break;
    }
  } catch (error) {
    console.warn(`Failed to prefetch route: ${routePath}`, error);
  }
};

/**
 * Prefetch images for a given set of URLs
 * @param imageUrls Array of image URLs to prefetch
 */
export const prefetchImages = (imageUrls: string[]): void => {
  if (typeof window === 'undefined') return;

  imageUrls.forEach((url) => {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'image';
    link.href = url;
    document.head.appendChild(link);
  });
};

/**
 * Prefetch critical resources on idle
 * @param resources Array of resource URLs
 */
export const prefetchOnIdle = (resources: string[]): void => {
  if (typeof window === 'undefined') return;

  const prefetch = () => {
    resources.forEach((resource) => {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = resource;
      document.head.appendChild(link);
    });
  };

  if ('requestIdleCallback' in window) {
    requestIdleCallback(prefetch);
  } else {
    setTimeout(prefetch, 1);
  }
};

/**
 * Preconnect to external domains for faster resource loading
 * @param domains Array of domain URLs
 */
export const preconnectDomains = (domains: string[]): void => {
  if (typeof window === 'undefined') return;

  domains.forEach((domain) => {
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = domain;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  });
};
