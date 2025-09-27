// src/lib/firebase/firebase.ts
import { initializeApp, getApps, getApp } from 'firebase/app';

const firebaseConfig = {
  projectId: "studio-8103551636-cdb5b",
  appId: "1:1017631991859:web:3eeac0c231005396f61b46",
  apiKey: "AIzaSyBQpYg6eb3ECA3KRLoPy8D4QFBlkyIWTg0",
  authDomain: "studio-8103551636-cdb5b.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "1017631991859"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
