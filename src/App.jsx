import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar          from './components/Navbar';
import StudentListPage from './pages/StudentListPage';
import FavouritesPage  from './pages/FavouritesPage';
import styles          from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <Navbar />
      <main className={styles.main}>
        <Routes>
          <Route path="/"           element={<StudentListPage />} />
          <Route path="/favourites" element={<FavouritesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
