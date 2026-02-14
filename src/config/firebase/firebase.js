// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB03WqYyet0Zr0GzEH2VBW4zSRch0fYSVE",
  authDomain: "todo-list-bced1.firebaseapp.com",
  projectId: "todo-list-bced1",
  storageBucket: "todo-list-bced1.firebasestorage.app",
  messagingSenderId: "901931110221",
  appId: "1:901931110221:web:8f8d2be424cb8e2c71b104",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);