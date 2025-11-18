import { useEffect, useRef, useState } from 'react';
import { ResourceError } from '../common/ResourceError';
import styles from './AudioEmbed.module.css';

interface AudioEmbedProps {
  url: string;
  title: string;
  type: 'audio' | 'podcast';
}

export const AudioEmbed = ({ url, title, type }: AudioEmbedProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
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

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleError = () => {
    console.error(`Failed to load ${type}: ${title}`);
    setHasError(true);
  };

  const handleRetry = () => {
    setHasError(false);
    setIsVisible(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    // Trigger re-render to retry loading
    setTimeout(() => setIsVisible(true), 100);
  };

  if (hasError) {
    return (
      <div ref={containerRef} className={styles.audioContainer}>
        <ResourceError 
          message={`Failed to load ${type}. Please check your connection and try again.`}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={styles.audioContainer}>
      {isVisible ? (
        <>
          <audio
            ref={audioRef}
            src={url}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
            onError={handleError}
            preload="metadata"
          />
          <div className={styles.player}>
            <div className={styles.info}>
              <span className={styles.icon}>
                {type === 'podcast' ? '🎙️' : '🎵'}
              </span>
              <span className={styles.title}>{title}</span>
            </div>
            <div className={styles.controls}>
              <button
                onClick={togglePlay}
                className={styles.playButton}
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? '⏸' : '▶'}
              </button>
              <span className={styles.time}>{formatTime(currentTime)}</span>
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleSeek}
                className={styles.seekBar}
                aria-label="Seek"
              />
              <span className={styles.time}>{formatTime(duration)}</span>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.placeholder} aria-label={`Loading ${type}: ${title}`}>
          <span>Loading {type}...</span>
        </div>
      )}
    </div>
  );
};
