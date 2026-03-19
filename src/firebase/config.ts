// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBD41JMD-AjZsbOhJFO4JvodTZVXcFjJGY",
  authDomain: "cool-drive-471212-v0.firebaseapp.com",
  projectId: "cool-drive-471212-v0",
  storageBucket: "cool-drive-471212-v0.firebasestorage.app",
  messagingSenderId: "720070974795",
  appId: "1:720070974795:web:0d9623ff1185ae6fb75cce",
  measurementId: "G-G6SD3T601Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

// Export the app for other uses if needed
export default app;