
import * as admin from 'firebase-admin';

// This is a server-side only file.

// IMPORTANT: The `GOOGLE_APPLICATION_CREDENTIALS` environment variable must be set
// in your hosting environment for this to work. Firebase App Hosting does this automatically.
// If you are running this locally, you need to set up a service account.
// See: https://firebase.google.com/docs/admin/setup

let app: admin.app.App;
let db: admin.firestore.Firestore;

try {
  if (!admin.apps.length) {
    // This will use the GOOGLE_APPLICATION_CREDENTIALS env var for initialization.
    admin.initializeApp();
  }
  app = admin.app();
  db = admin.firestore();
} catch (error) {
  console.error("Firebase Admin SDK initialization error:", error);
  // In a real app, you might want to handle this more gracefully.
  // For now, we'll log the error and the app might not function correctly
  // if Firebase Admin services are required.
}

export function getFirebaseAdmin() {
  if (!app || !db) {
    throw new Error("Firebase Admin has not been initialized. Ensure GOOGLE_APPLICATION_CREDENTIALS is set.");
  }
  return { app, db };
}
