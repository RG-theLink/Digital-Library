import { useEffect, useRef, useState } from 'react';
import ReactPlayer from 'react-player';
import { ResourceError } from '../common/ResourceError';
import styles from './VideoEmbed.module.css';

interface VideoEmbedProps {
  url: string;
  title: string;
}

export const VideoEmbed = ({ url, title }: VideoEmbedProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasError, setHasError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleError = () => {
    console.error(`Failed to load video: ${title}`);
    setHasError(true);
  };

  const handleRetry = () => {
    setHasError(false);
    setIsVisible(false);
    // Trigger re-render to retry loading
    setTimeout(() => setIsVisible(true), 100);
  };

  if (hasError) {
    return (
      <div ref={containerRef} className={styles.videoContainer}>
        <ResourceError 
          message="Failed to load video. Please check your connection and try again."
          onRetry={handleRetry}
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={styles.videoContainer}>
      {isVisible ? (
        <ReactPlayer
          url={url}
          width="100%"
          height="100%"
          controls
          className={styles.player}
          onError={handleError}
          config={{
            youtube: {
              playerVars: { showinfo: 1 }
            }
          }}
        />
      ) : (
        <div className={styles.placeholder} aria-label={`Loading video: ${title}`}>
          <span>Loading video...</span>
        </div>
      )}
    </div>
  );
};
