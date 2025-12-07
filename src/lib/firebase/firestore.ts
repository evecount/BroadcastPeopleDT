// src/lib/firebase/firestore.ts
import { getFirestore, collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { app } from './firebase';
import type { Creator } from '@/lib/schemas/creator';
import type { FilmSubmission, ScreeningSubmission, RfpSubmission } from './types';

const db = getFirestore(app);

// This function now accepts an array of Creator objects.
export async function addFilmmakers(creators: Partial<Creator>[]): Promise<void> {
    const creatorsCollection = collection(db, 'creators');
  
    for (const creator of creators) {
      if (!creator.identity?.displayName) {
        console.warn('Skipping creator with no display name.');
        continue;
      }
      
      // Check for duplicates based on name to avoid re-adding
      const q = query(creatorsCollection, where("identity.displayName", "==", creator.identity.displayName));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        try {
          await addDoc(creatorsCollection, {
            ...creator,
            createdAt: serverTimestamp(),
          });
          console.log(`Added creator: ${creator.identity.displayName}`);
        } catch (error) {
          console.error(`Error adding creator ${creator.identity.displayName}:`, error);
        }
      } else {
        console.log(`Creator already exists: ${creator.identity.displayName}`);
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
