import React from 'react';
import styles from './SubCategoryCard.module.css';

interface SubCategoryCardProps {
  title: string;
  description: string;
  icon: string;
  onClick: () => void;
}

export const SubCategoryCard: React.FC<SubCategoryCardProps> = ({
  title,
  description,
  icon,
  onClick,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div 
      className={styles.subCategoryCard} 
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View ${title} resources`}
    >
      <div className={styles.iconContainer}>
        <span className={styles.icon} aria-hidden="true">{icon}</span>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
};
