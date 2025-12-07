// src/lib/firebase/firestore.ts
import { getFirestore, collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { app } from './firebase';
import type { Creator } from '@/lib/schemas/creator';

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
