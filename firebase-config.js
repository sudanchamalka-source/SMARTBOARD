// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCOwhyroFym67g4Ze6LTGVnuEKzqG-vmew",
  authDomain: "smart-board-d94ad.firebaseapp.com",
  projectId: "smart-board-d94ad",
  storageBucket: "smart-board-d94ad.firebasestorage.app",
  messagingSenderId: "826595197758",
  appId: "1:826595197758:web:05e9491ec581944170626f",
  measurementId: "G-C84KSB13FP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
