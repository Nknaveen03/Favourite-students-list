import React, { createContext, useContext, useState } from 'react';

export const StudentContext = createContext();

export function useStudents() {
  return useContext(StudentContext);
}

export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addFavourite = (student) => {
    setFavourites((prev) => {
      const alreadyAdded = prev.some((s) => s.id === student.id);
      if (alreadyAdded) return prev;
      return [...prev, student];
    });
  };

  const removeFavourite = (studentId) => {
    setFavourites((prev) => prev.filter((s) => s.id !== studentId));
  };

  const isFavourite = (studentId) => {
    return favourites.some((s) => s.id === studentId);
  };

  const value = {
    favourites,
    addFavourite,
    removeFavourite,
    isFavourite,
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
}
