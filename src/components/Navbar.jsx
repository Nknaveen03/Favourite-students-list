import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import styles from './Navbar.module.css';

function Navbar() {
  const { favourites } = useStudents();
  const location = useLocation();

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <span className={styles.brandDot} />
        <span className={styles.brandName}>StudentApp</span>
      </div>

      <div className={styles.links}>
        <Link
          to="/"
          className={`${styles.link} ${location.pathname === '/' ? styles.active : ''}`}
        >
          All Students
        </Link>

        <Link
          to="/favourites"
          className={`${styles.link} ${location.pathname === '/favourites' ? styles.active : ''}`}
        >
          Favourites
          {favourites.length > 0 && (
            <span className={styles.badge}>{favourites.length}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
