import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";



const firebaseConfig = {
  apiKey: "AIzaSyANinmYxHfjQhnM_2MgyQYATWrMk7mHjpE",
  authDomain: "gestortareasreact.firebaseapp.com",
  projectId: "gestortareasreact",
  storageBucket: "gestortareasreact.firebasestorage.app",
  messagingSenderId: "129568175599",
  appId: "1:129568175599:web:fae94e1806d7fe3a51b21a"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);

export const storage = getStorage(app);