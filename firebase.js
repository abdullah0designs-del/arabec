// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCUhP9_A_vgqjEqGprKO6LfhvS6RMkMu1c",
  authDomain: "ashraf-7abed.firebaseapp.com",
  projectId: "ashraf-7abed",
  storageBucket: "ashraf-7abed.firebasestorage.app",
  messagingSenderId: "164764780600",
  appId: "1:164764780600:web:b5cb2a24402e7993c5becd",
  measurementId: "G-FH9VXRP316"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firestore
const db = firebase.firestore();
