// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "automate-ai-6f45e.firebaseapp.com",
  projectId: "automate-ai-6f45e",
  storageBucket: "automate-ai-6f45e.firebasestorage.app",
  messagingSenderId: "111444350037",
  appId: "1:111444350037:web:031c8bee90389c296c30dc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();