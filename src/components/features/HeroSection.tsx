import React, { useState, useCallback, useEffect } from 'react';
import { LazyImage } from '../common/LazyImage';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  headline: string;
  onSearch: (query: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ headline, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Debounced search with 300ms delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim()) {
        onSearch(searchQuery);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, onSearch]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  }, [searchQuery, onSearch]);

  return (
    <section className={styles.heroSection}>
      <div className={styles.backgroundImage}>
        <LazyImage 
          src="/images/hero-background.jpg"
          alt=""
          priority={true}
          className={styles.heroImage}
        />
      </div>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <h1 className={styles.headline}>{headline}</h1>
        <form onSubmit={handleSubmit} className={styles.searchForm}>
          <input
            type="text"
            placeholder="Search for resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
            aria-label="Search resources"
          />
          <button type="submit" className={styles.searchButton} aria-label="Search">
            🔍
          </button>
        </form>
      </div>
    </section>
  );
};
