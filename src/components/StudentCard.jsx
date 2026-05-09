import React from 'react';
import { useStudents } from '../context/StudentContext';
import styles from './StudentCard.module.css';

const DEPT_COLORS = {
  'Computer Science':  '#2563eb',
  'Information Tech':  '#7c3aed',
  'Electronics':       '#d97706',
  'Mechanical Eng.':   '#059669',
  'Civil Eng.':        '#dc2626',
};

function StudentCard({ student }) {
  const { addFavourite, removeFavourite, isFavourite } = useStudents();
  const fav = isFavourite(student.id);
  const accentColor = DEPT_COLORS[student.department] || '#888780';

  const handleToggle = () => {
    if (fav) {
      removeFavourite(student.id);
    } else {
      addFavourite(student);
    }
  };

  return (
    <div className={styles.card} style={{ '--accent': accentColor }}>
      <div className={styles.stripe} />

      <div className={styles.body}>
        <div className={styles.top}>
          <div>
            <h3 className={styles.name}>{student.name}</h3>
            <span className={styles.roll}>{student.roll}</span>
          </div>
          <div className={styles.gpa}>{student.gpa.toFixed(1)}</div>
        </div>

        <div className={styles.meta}>
          <span className={styles.tag}>{student.department}</span>
          <span className={styles.tag}>Year {student.year}</span>
        </div>
      </div>

      <button
        className={`${styles.btn} ${fav ? styles.btnRemove : styles.btnAdd}`}
        onClick={handleToggle}
      >
        {fav ? '✕  Remove' : '♥  Add to Favourite'}
      </button>
    </div>
  );
}

export default StudentCard;
