// src/hooks/useCollection.js
import { useState, useEffect } from 'react';
// import { firebase } from '../config/firebase';

export const useCollection = (collection) => {
  const [documents, setDocuments] = useState(null);
  const [error, setError] = useState(null);

  // useEffect(() => {
  //   const unsubscribe = firebase.firestore().collection(collection).onSnapshot(snapshot => {
  //     let results = [];
  //     snapshot.forEach(doc => {
  //       results.push({ ...doc.data(), id: doc.id });
  //     });
  //     setDocuments(results);
  //     setError(null);
  //   }, err => {
  //     console.error(err);
  //     setError('could not fetch the data');
  //   });

  //   return () => unsubscribe();
  // }, [collection]);

  return { documents, error };
};
