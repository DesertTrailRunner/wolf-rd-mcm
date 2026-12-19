// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDmJHDNJ8_n5xKS6hOoaEyte-wPg7GMdSI",
  authDomain: "wolf-rd-bay-village.firebaseapp.com",
  projectId: "wolf-rd-bay-village",
  storageBucket: "wolf-rd-bay-village.firebasestorage.app",
  messagingSenderId: "513323518282",
  appId: "1:513323518282:web:ee2492038200ed489f59b3",
  measurementId: "G-EGLDTJ404C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);