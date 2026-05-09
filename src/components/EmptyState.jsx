import React from 'react';
import { Link } from 'react-router-dom';
import styles from './EmptyState.module.css';

function EmptyState() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.icon}>♡</div>
      <h2 className={styles.title}>No favourite students added yet</h2>
      <p className={styles.sub}>
        Go to the student list and click <strong>Add to Favourite</strong> to get started.
      </p>
      <Link to="/" className={styles.cta}>View All Students</Link>
    </div>
  );
}

export default EmptyState;
