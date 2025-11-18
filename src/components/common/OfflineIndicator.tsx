import styles from './OfflineIndicator.module.css';

export const OfflineIndicator = () => {
  return (
    <div className={styles.offlineIndicator} role="alert" aria-live="polite">
      <span className={styles.offlineIcon}>📡</span>
      <span className={styles.offlineText}>Offline</span>
    </div>
  );
};
