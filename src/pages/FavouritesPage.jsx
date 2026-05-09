import React from 'react';
import StudentCard from '../components/StudentCard';
import EmptyState  from '../components/EmptyState';
import { useStudents } from '../context/StudentContext';
import styles from './FavouritesPage.module.css';

function FavouritesPage() {
  const { favourites, removeFavourite } = useStudents();

  return (
    <div className={styles.page}>

      <div className={styles.header}>
        <h1 className={styles.title}>Favourite Students</h1>
        <p className={styles.sub}>
          {favourites.length === 0
            ? 'No favourites yet'
            : `${favourites.length} student${favourites.length > 1 ? 's' : ''} favourited`}
        </p>
      </div>

      {favourites.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className={styles.actions}>
            <button
              className={styles.clearBtn}
              onClick={() => favourites.forEach((s) => removeFavourite(s.id))}
            >
              Clear all
            </button>
          </div>

          <div className={styles.list}>
            {favourites.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default FavouritesPage;
