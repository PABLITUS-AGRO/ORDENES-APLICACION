
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCtLGmO7a3rCoQwo68SVjZg18sbg2GTRq0",
  authDomain: "pablitus-41221.firebaseapp.com",
  projectId: "pablitus-41221",
  storageBucket: "pablitus-41221.appspot.com",
  messagingSenderId: "295209847698",
  appId: "1:295209847698:web:0424107ed0892b8a1d0f4b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get a Firestore instance
export const db = getFirestore(app);
