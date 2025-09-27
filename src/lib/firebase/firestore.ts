// src/lib/firebase/firestore.ts
import { getFirestore, collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { app } from './firebase';
import type { Filmmaker } from '@/ai/flows/crawl-filmmaker-data';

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
