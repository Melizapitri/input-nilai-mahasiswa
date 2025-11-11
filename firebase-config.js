// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDNAkAsYTbzitPEnE7mH2w7prpJxQqVr2c",
  authDomain: "input-nilai-mahasiswa-b538f.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-b538f",
  storageBucket: "input-nilai-mahasiswa-b538f.appspot.com",
  messagingSenderId: "362846701446",
  appId: "1:362846701446:web:85ceba4705631720de4e07",
  measurementId: "G-98PSYLR1DX"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Ekspor database Firestore
export const db = getFirestore(app);
