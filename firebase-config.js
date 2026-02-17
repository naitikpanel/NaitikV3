// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAIm41aMJxKIaZ36F0M_vwWeys8HwHKaWA",
  authDomain: "eleven-v3-bf122.firebaseapp.com",
  databaseURL: "https://eleven-v3-bf122-default-rtdb.firebaseio.com",
  projectId: "eleven-v3-bf122",
  storageBucket: "eleven-v3-bf122.firebasestorage.app",
  messagingSenderId: "350464106258",
  appId: "1:350464106258:web:96066692979aed8b6a9dcb",
  measurementId: "G-YDSS5B8NKC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };