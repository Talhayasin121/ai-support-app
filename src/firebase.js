import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
 apiKey: "AIzaSyAjizE_nYnbErG2kTqlm6Br9CAFoiyPSkk",
  authDomain: "ai-support-app-49245.firebaseapp.com",
  projectId: "ai-support-app-49245",
  storageBucket: "ai-support-app-49245.firebasestorage.app",
  messagingSenderId: "745959816391",
  appId: "1:745959816391:web:882a3241d96e902a2352e2",
  measurementId: "G-KR068MJ6NS"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); // Exports the DB for KB uploads