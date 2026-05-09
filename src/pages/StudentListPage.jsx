import React, { useState } from 'react';
import StudentCard from '../components/StudentCard';
import students from '../data/students';
import { useStudents } from '../context/StudentContext';
import styles from './StudentListPage.module.css';

function StudentListPage() {
  const { favourites } = useStudents();
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('All');

  const departments = ['All', ...new Set(students.map((s) => s.department))];

  const filtered = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.roll.toLowerCase().includes(search.toLowerCase());
    const matchDept = filterDept === 'All' || s.department === filterDept;
    return matchSearch && matchDept;
  });

  return (
    <div className={styles.page}>

      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>All Students</h1>
          <p className={styles.sub}>
            {students.length} students &nbsp;·&nbsp; {favourites.length} favourited
          </p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <input
          className={styles.search}
          type="text"
          placeholder="Search by name or roll no…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className={styles.filters}>
          {departments.map((dept) => (
            <button
              key={dept}
              className={`${styles.filterBtn} ${filterDept === dept ? styles.filterActive : ''}`}
              onClick={() => setFilterDept(dept)}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className={styles.noMatch}>No students match your search.</p>
      ) : (
        <div className={styles.list}>
          {filtered.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentListPage;
