/**
 * Image loading and optimization utilities
 */

export interface ImageLoaderOptions {
  width?: number;
  quality?: number;
  format?: 'webp' | 'jpeg' | 'png';
}

/**
 * Generate optimized image URL with parameters
 * @param src Original image source
 * @param options Optimization options
 * @returns Optimized image URL
 */
export const getOptimizedImageUrl = (
  src: string,
  options: ImageLoaderOptions = {}
): string => {
  // For external URLs, return as-is
  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }

  const { width, quality = 75, format } = options;

  // Build query parameters for image optimization
  const params = new URLSearchParams();
  if (width) params.append('w', width.toString());
  if (quality) params.append('q', quality.toString());
  if (format) params.append('f', format);

  const queryString = params.toString();
  return queryString ? `${src}?${queryString}` : src;
};

/**
 * Generate srcset for responsive images
 * @param src Original image source
 * @param widths Array of widths for srcset
 * @returns srcset string
 */
export const generateSrcSet = (src: string, widths: number[]): string => {
  return widths
    .map((width) => {
      const url = getOptimizedImageUrl(src, { width });
      return `${url} ${width}w`;
    })
    .join(', ');
};

/**
 * Generate sizes attribute for responsive images
 * @param breakpoints Object mapping breakpoints to sizes
 * @returns sizes string
 */
export const generateSizes = (
  breakpoints: Record<string, string>
): string => {
  return Object.entries(breakpoints)
    .map(([breakpoint, size]) => {
      if (breakpoint === 'default') return size;
      return `(max-width: ${breakpoint}) ${size}`;
    })
    .join(', ');
};

/**
 * Preload critical images
 * @param images Array of image URLs to preload
 */
export const preloadCriticalImages = (images: string[]): void => {
  if (typeof document === 'undefined') return;

  images.forEach((src) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    
    // Add WebP support check
    if (supportsWebP()) {
      link.type = 'image/webp';
    }
    
    document.head.appendChild(link);
  });
};

/**
 * Check if browser supports WebP
 * @returns Promise resolving to boolean
 */
export const supportsWebP = (): boolean => {
  if (typeof document === 'undefined') return false;

  const canvas = document.createElement('canvas');
  if (canvas.getContext && canvas.getContext('2d')) {
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
  }
  return false;
};

/**
 * Calculate optimal image dimensions based on container and DPR
 * @param containerWidth Container width in pixels
 * @param containerHeight Container height in pixels
 * @returns Optimal dimensions
 */
export const getOptimalImageDimensions = (
  containerWidth: number,
  containerHeight: number
): { width: number; height: number } => {
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  
  // Cap DPR at 2 for performance
  const cappedDpr = Math.min(dpr, 2);
  
  return {
    width: Math.round(containerWidth * cappedDpr),
    height: Math.round(containerHeight * cappedDpr),
  };
};
