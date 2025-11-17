import { useEffect, useRef, useState } from 'react';
import ReactPlayer from 'react-player';
import styles from './VideoEmbed.module.css';

interface VideoEmbedProps {
  url: string;
  title: string;
}

export const VideoEmbed = ({ url, title }: VideoEmbedProps) => {
  const [isVisible, setIsVisible] = useState(false);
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

  return (
    <div ref={containerRef} className={styles.videoContainer}>
      {isVisible ? (
        <ReactPlayer
          url={url}
          width="100%"
          height="100%"
          controls
          className={styles.player}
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
