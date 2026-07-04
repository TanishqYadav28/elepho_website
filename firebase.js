// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCWn6c8xyPyM6NzpsHXenu1a2E8hVUEqG0",
    authDomain: "elepho-admin.firebaseapp.com",
    projectId: "elepho-admin",
    storageBucket: "elepho-admin.firebasestorage.app",
    messagingSenderId: "434807989279",
    appId: "1:434807989279:web:951464cb2f68611823212a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore Database
const db = getFirestore(app);

// Export Database
export { app,db };

console.log("✅ Firebase Connected Successfully");