import styles from './LoadingFallback.module.css';

export const LoadingFallback = () => {
  return (
    <div className={styles.container}>
      <div className={styles.spinner}></div>
      <p className={styles.text}>Loading...</p>
    </div>
  );
};
