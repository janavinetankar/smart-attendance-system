import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyABqmo4lmtaNAzghoJ-G3jikzaTt-DJSxM",
  authDomain: "smart-attendance-system-4adc8.firebaseapp.com",
  projectId: "smart-attendance-system-4adc8",
  storageBucket: "smart-attendance-system-4adc8.firebasestorage.app",
  messagingSenderId: "345827108135",
  appId: "1:345827108135:web:171448218838d8f5fdf502",
  measurementId: "G-4WRJBDW5BR",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;