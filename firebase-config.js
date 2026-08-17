/**
 * Zelmora - Firebase Configuration & Client Initialization
 * Production-ready for Netlify deployment with Firebase Auth & Cloud Firestore
 *
 * NOTE FOR PRODUCTION DEPLOYMENT:
 * If you deploy to your own custom Firebase project, you can replace the firebaseConfig
 * values below with your Firebase Console Project Settings > Web App config.
 */

import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { 
  getFirestore, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  runTransaction,
  serverTimestamp,
  increment
} from "firebase/firestore";

export const firebaseConfig = {
  projectId: "gen-lang-client-0375243351",
  appId: "1:1076325117741:web:a63359bbe754d5dab1eda4",
  apiKey: "AIzaSyBc5ZyvasyOyK1KV3WplH1Q-8_VKnxjQ_g",
  authDomain: "gen-lang-client-0375243351.firebaseapp.com",
  storageBucket: "gen-lang-client-0375243351.firebasestorage.app",
  messagingSenderId: "1076325117741"
};

const DATABASE_ID = "ai-studio-zelmora-0bc36dda-5a3f-443c-b3ec-40049b0d259d";

// Initialize Firebase App & Auth
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Initialize Firestore
let db;
try {
  db = DATABASE_ID ? getFirestore(app, DATABASE_ID) : getFirestore(app);
} catch (err) {
  console.warn("[Zelmora Firebase] Custom database ID fallback to default:", err);
  db = getFirestore(app);
}

// Expose Firebase API globally for seamless vanilla JS integration
window.ZelmoraFirebase = {
  app,
  auth,
  db,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  collection,
  query,
  orderBy,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  increment,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  isReady: true
};

// Dispatch readiness event
window.dispatchEvent(new CustomEvent("zelmora-firebase-ready", { detail: window.ZelmoraFirebase }));
