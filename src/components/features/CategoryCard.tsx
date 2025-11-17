import React from 'react';
import { CategoryCardProps } from '../../types/common';
import styles from './CategoryCard.module.css';

export const CategoryCard: React.FC<CategoryCardProps> = ({
  title,
  description,
  imageUrl,
  icon,
  onClick,
  variant,
}) => {
  return (
    <div className={styles.categoryCard} onClick={onClick}>
      {variant === 'main' && imageUrl && (
        <div className={styles.imageContainer}>
          <img src={imageUrl} alt={title} className={styles.image} />
          <div className={styles.overlay} />
        </div>
      )}
      {variant === 'sub' && icon && (
        <div className={styles.iconContainer}>
          <span className={styles.icon}>{icon}</span>
        </div>
      )}
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
      </div>
    </div>
  );
};
