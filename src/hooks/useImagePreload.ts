import { useEffect, useState } from 'react';

/**
 * Hook to preload images for better performance
 * @param imageUrls Array of image URLs to preload
 * @returns Loading state
 */
export const useImagePreload = (imageUrls: string[]): boolean => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!imageUrls.length) {
      setIsLoaded(true);
      return;
    }

    let loadedCount = 0;
    const totalImages = imageUrls.length;

    const preloadImage = (url: string) => {
      return new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          loadedCount++;
          if (loadedCount === totalImages) {
            setIsLoaded(true);
          }
          resolve();
        };
        img.onerror = () => {
          loadedCount++;
          if (loadedCount === totalImages) {
            setIsLoaded(true);
          }
          reject();
        };
        img.src = url;
      });
    };

    Promise.allSettled(imageUrls.map(preloadImage));
  }, [imageUrls]);

  return isLoaded;
};

/**
 * Generate blur data URL for placeholder
 * @param width Width of the blur placeholder
 * @param height Height of the blur placeholder
 * @returns Data URL for blur placeholder
 */
export const generateBlurDataUrl = (width = 10, height = 10): string => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) return '';
  
  // Create a simple gradient as placeholder
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#f0f0f0');
  gradient.addColorStop(1, '#e0e0e0');
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  return canvas.toDataURL();
};
