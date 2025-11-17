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
  return (
    <div className={styles.subCategoryCard} onClick={onClick}>
      <div className={styles.iconContainer}>
        <span className={styles.icon}>{icon}</span>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
};
