import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDjHY7jijWQ5Cd2x6hYR2ZjkE7OQawpqm0",
  authDomain: "monappfirebase-37fa8.firebaseapp.com",
  projectId: "monappfirebase-37fa8",
  storageBucket: "monappfirebase-37fa8.firebasestorage.app",
  messagingSenderId: "245501355304",
  appId: "1:245501355304:web:e85d0c18f69b8726921c1d"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);