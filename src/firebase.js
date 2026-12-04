// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Tus credenciales reales de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBw8pB2ckNGw53wnpslzWxzKZNQE5z8KyA",
  authDomain: "ae-painting-final.firebaseapp.com",
  projectId: "ae-painting-final",
  storageBucket: "ae-painting-final.firebasestorage.app",
  messagingSenderId: "306327428920",
  appId: "1:306327428920:web:e70f08ef86a5f436a4abcd"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar los servicios que vamos a usar
export const auth = getAuth(app);
export const db = getFirestore(app);