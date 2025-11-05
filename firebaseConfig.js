import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyApmqbwoQDanQ8GYjO-U4I3bhUIyzG0UhQ",
  authDomain: "crudfiresoso.firebaseapp.com",
  projectId: "crudfiresoso",
  storageBucket: "crudfiresoso.firebasestorage.app",
  messagingSenderId: "431761287541",
  appId: "1:431761287541:web:71134f8dc8bcef6763cb3c",
  measurementId: "G-VRKW6X6JKX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
const analytics = getAnalytics(app);