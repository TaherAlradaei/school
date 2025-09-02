
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "constructai-jy4x1",
  "appId": "1:868720637633:web:da60cf6460128efba94640",
  "storageBucket": "constructai-jy4x1.firebasestorage.app",
  "apiKey": "AIzaSyCzLxCBHn_KYDWqN29Z23d0ZVDctEQwWxA",
  "authDomain": "constructai-jy4x1.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "868720637633"
};

const app: FirebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

const firestore = getFirestore(app);

export { app, firestore };
