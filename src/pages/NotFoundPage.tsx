import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

export const NotFoundPage = () => {
  return (
    <div className={styles.container} role="main">
      <article className={styles.content}>
        <h1 className={styles.title}>404</h1>
        <h2 className={styles.subtitle}>Page Not Found</h2>
        <p className={styles.description}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <nav className={styles.actions} aria-label="Error page navigation">
          <Link to="/" className={styles.primaryButton}>
            Go to Homepage
          </Link>
          <Link to="/categories" className={styles.secondaryButton}>
            Browse Categories
          </Link>
        </nav>
      </article>
    </div>
  );
};
