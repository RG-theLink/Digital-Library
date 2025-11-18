import React from 'react';
import { CategoryCardProps } from '../../types/common';
import { LazyImage } from '../common/LazyImage';
import styles from './CategoryCard.module.css';

export const CategoryCard: React.FC<CategoryCardProps> = ({
  title,
  description,
  imageUrl,
  icon,
  onClick,
  variant,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div 
      className={styles.categoryCard} 
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View ${title} category`}
    >
      {variant === 'main' && imageUrl && (
        <div className={styles.imageContainer}>
          <LazyImage 
            src={imageUrl} 
            alt={`${title} category`} 
            className={styles.image}
          />
          <div className={styles.overlay} aria-hidden="true" />
        </div>
      )}
      {variant === 'sub' && icon && (
        <div className={styles.iconContainer}>
          <span className={styles.icon} aria-hidden="true">{icon}</span>
        </div>
      )}
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
      </div>
    </div>
  );
};
