import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Firebase configuration — values pulled directly for reliability
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBcR1kcOHV7f5ATLiY8LWzuqmUA9fkyVoY",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "skyfarm-22ba0.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "skyfarm-22ba0",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "skyfarm-22ba0.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "617004886085",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:617004886085:web:68413ae9b80d7747185b2c",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-PS9G36V5GD"
};

// Prevent re-initializing if hot-reload triggers this multiple times
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };
