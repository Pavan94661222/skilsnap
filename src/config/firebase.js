import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBvOkBwJ7XJ8K9L0M1N2O3P4Q5R6S7T8U9V",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "skilsnap-mvp.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "skilsnap-mvp",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "skilsnap-mvp.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789012",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789012:web:abcdef1234567890",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Authentication helper
export const authenticateUser = async (customToken = null) => {
  try {
    if (customToken) {
      // Sign in with custom token if provided
      const userCredential = await signInWithCustomToken(auth, customToken);
      return userCredential.user;
    } else {
      // Fallback to anonymous sign-in
      const userCredential = await signInAnonymously(auth);
      return userCredential.user;
    }
  } catch (error) {
    console.error('Authentication error:', error);
    throw error;
  }
};

export default app;
