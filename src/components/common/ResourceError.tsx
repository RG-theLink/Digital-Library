import { ReactNode } from 'react';
import styles from './ResourceError.module.css';

interface ResourceErrorProps {
  message?: ReactNode;
  onRetry?: () => void;
}

export const ResourceError = ({ 
  message = 'Failed to load resource', 
  onRetry 
}: ResourceErrorProps) => {
  return (
    <div className={styles.errorContainer}>
      <div className={styles.errorIcon}>⚠️</div>
      <div className={styles.errorMessage}>{message}</div>
      {onRetry && (
        <button 
          onClick={onRetry}
          className={styles.retryButton}
          aria-label="Try loading resource again"
        >
          Try Again
        </button>
      )}
    </div>
  );
};
