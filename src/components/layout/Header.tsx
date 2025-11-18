import { Link } from 'react-router-dom';
import Navigation from './Navigation';
import { OfflineIndicator } from '../common/OfflineIndicator';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import styles from './Header.module.css';

const Header = () => {
  const isOnline = useOnlineStatus();

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>📚</span>
          <span>Curated Library</span>
        </Link>
        <div className={styles.headerRight}>
          {!isOnline && <OfflineIndicator />}
          <Navigation />
        </div>
      </div>
    </header>
  );
};

export default Header;
