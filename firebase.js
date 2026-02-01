import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCAUSoVsp2k9aDZQpW9EiIxIDmwbhJBrFw",
  authDomain: "travel-diary-6b821.firebaseapp.com",
  projectId: "travel-diary-6b821",
  storageBucket: "travel-diary-6b821.firebasestorage.app",
  messagingSenderId: "700072750136",
  appId: "1:700072750136:web:67cb511e64e29a59b94acd"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
