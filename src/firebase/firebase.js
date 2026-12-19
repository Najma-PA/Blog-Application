// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC7NTJuwdhJoz24A8LYBq3FAqRiyEDyIjM",
  authDomain: "blog-posting-app-c318b.firebaseapp.com",
  projectId: "blog-posting-app-c318b",
  storageBucket: "blog-posting-app-c318b.firebasestorage.app",
  messagingSenderId: "286283742231",
  appId: "1:286283742231:web:70fd69ebfd390dbe4db052"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//initialize Authentication
export const auth= getAuth(app);

//initialize firestore
export const db= getFirestore(app);
