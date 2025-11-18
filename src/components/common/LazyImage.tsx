import { useState, useEffect, useRef } from 'react';
import styles from './LazyImage.module.css';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  blurDataUrl?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export const LazyImage = ({
  src,
  alt,
  className = '',
  blurDataUrl,
  width,
  height,
  priority = false,
}: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (priority) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '50px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  // Generate WebP and fallback URLs
  const getImageUrls = (originalSrc: string) => {
    // If it's already a full URL, return as-is
    if (originalSrc.startsWith('http')) {
      return { webp: originalSrc, fallback: originalSrc };
    }

    // For local images, generate WebP version
    const basePath = originalSrc.replace(/\.(jpg|jpeg|png)$/i, '');
    const extension = originalSrc.match(/\.(jpg|jpeg|png)$/i)?.[0] || '.jpg';
    
    return {
      webp: `${basePath}.webp`,
      fallback: `${basePath}${extension}`,
    };
  };

  const { webp, fallback } = getImageUrls(src);

  return (
    <div 
      className={`${styles.imageWrapper} ${className}`}
      style={{ 
        aspectRatio: width && height ? `${width} / ${height}` : undefined 
      }}
    >
      {blurDataUrl && !isLoaded && (
        <img
          src={blurDataUrl}
          alt=""
          className={styles.blurPlaceholder}
          aria-hidden="true"
        />
      )}
      
      {isInView && (
        <picture>
          <source srcSet={webp} type="image/webp" />
          <source srcSet={fallback} type="image/jpeg" />
          <img
            ref={imgRef}
            src={fallback}
            alt={alt}
            className={`${styles.image} ${isLoaded ? styles.loaded : ''}`}
            onLoad={() => setIsLoaded(true)}
            loading={priority ? 'eager' : 'lazy'}
            width={width}
            height={height}
          />
        </picture>
      )}
      
      {!isInView && !priority && (
        <div className={styles.placeholder} aria-label={`Loading ${alt}`} />
      )}
    </div>
  );
};
