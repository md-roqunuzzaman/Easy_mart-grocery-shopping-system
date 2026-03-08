// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBkaR8UnR7fYPHt58LM0UGoSFSULUQYXnk",
  authDomain: "auth-d5867.firebaseapp.com",
  projectId: "auth-d5867",
  storageBucket: "auth-d5867.firebasestorage.app",
  messagingSenderId: "64414663892",
  appId: "1:64414663892:web:1de0aa4ddf17e358616741"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);