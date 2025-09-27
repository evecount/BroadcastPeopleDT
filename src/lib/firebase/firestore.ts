// src/lib/firebase/firestore.ts
import { getFirestore, collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { app } from './firebase';
import type { Filmmaker } from '@/ai/flows/crawl-filmmaker-data';
import type { FilmSubmission, ScreeningSubmission, RfpSubmission } from './types';

const db = getFirestore(app);

export async function addFilmmakers(filmmakers: Filmmaker[]): Promise<void> {
    const filmmakersCollection = collection(db, 'filmmakers');
  
    for (const filmmaker of filmmakers) {
      // Check for duplicates based on name to avoid re-adding
      const q = query(filmmakersCollection, where("name", "==", filmmaker.name));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        try {
          await addDoc(filmmakersCollection, {
            ...filmmaker,
            createdAt: serverTimestamp(),
          });
          console.log(`Added filmmaker: ${filmmaker.name}`);
        } catch (error) {
          console.error(`Error adding filmmaker ${filmmaker.name}:`, error);
        }
      } else {
        console.log(`Filmmaker already exists: ${filmmaker.name}`);
      }
    }
  }

export async function addFilmSubmission(submission: FilmSubmission): Promise<string> {
    const submissionsCollection = collection(db, 'filmSubmissions');
    try {
        const docRef = await addDoc(submissionsCollection, {
        ...submission,
        submittedAt: serverTimestamp(),
        });
        console.log(`Added film submission: ${submission.filmTitle}`);
        return docRef.id;
    } catch (error) {
        console.error(`Error adding film submission ${submission.filmTitle}:`, error);
        throw new Error('Could not add film submission to database.');
    }
}

export async function addRfpSubmission(submission: RfpSubmission): Promise<string> {
    const rfpsCollection = collection(db, 'rfpSubmissions');
    try {
        const docRef = await addDoc(rfpsCollection, {
        ...submission,
        submittedAt: serverTimestamp(),
        });
        console.log(`Added RFP from: ${submission.companyName}`);
        return docRef.id;
    } catch (error) {
        console.error(`Error adding RFP from ${submission.companyName}:`, error);
        throw new Error('Could not add RFP to database.');
    }
}

export async function addScreeningSubmission(submission: ScreeningSubmission): Promise<string> {
    const screeningsCollection = collection(db, 'screeningSubmissions');
    try {
        const docRef = await addDoc(screeningsCollection, {
        ...submission,
        submittedAt: serverTimestamp(),
        });
        console.log(`Added screening for: ${submission.filmTitle}`);
        return docRef.id;
    } catch (error) {
        console.error(`Error adding screening for ${submission.filmTitle}:`, error);
        throw new Error('Could not add screening to database.');
    }
}
