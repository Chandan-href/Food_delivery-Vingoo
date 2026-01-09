// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "vingoo-food-delivery-53cdf.firebaseapp.com",
  projectId: "vingoo-food-delivery-53cdf",
  storageBucket: "vingoo-food-delivery-53cdf.firebasestorage.app",
  messagingSenderId: "439030018838",
  appId: "1:439030018838:web:7489912da9bf5cecc8d637",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
