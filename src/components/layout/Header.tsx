import { Link } from 'react-router-dom';
import Navigation from './Navigation';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>📚</span>
          <span>Curated Library</span>
        </Link>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;
