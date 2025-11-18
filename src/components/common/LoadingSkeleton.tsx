import React from 'react';
import styles from './LoadingSkeleton.module.css';

interface LoadingSkeletonProps {
  variant?: 'card' | 'text' | 'circle' | 'rectangle';
  width?: string;
  height?: string;
  count?: number;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  variant = 'rectangle',
  width = '100%',
  height = '20px',
  count = 1,
}) => {
  const skeletons = Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className={`${styles.skeleton} ${styles[variant]}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  ));

  return <>{skeletons}</>;
};

export const CardSkeleton: React.FC = () => {
  return (
    <div className={styles.cardSkeleton} aria-hidden="true">
      <div className={styles.skeletonImage} />
      <div className={styles.skeletonContent}>
        <LoadingSkeleton variant="text" height="24px" width="80%" />
        <LoadingSkeleton variant="text" height="16px" width="100%" count={2} />
      </div>
    </div>
  );
};

export const ResourceCardSkeleton: React.FC = () => {
  return (
    <div className={styles.resourceCardSkeleton} aria-hidden="true">
      <div className={styles.skeletonHeader}>
        <LoadingSkeleton variant="text" height="28px" width="70%" />
        <LoadingSkeleton variant="rectangle" height="24px" width="80px" />
      </div>
      <LoadingSkeleton variant="text" height="16px" width="100%" count={2} />
      <div className={styles.skeletonEmbed} />
    </div>
  );
};
