
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAlB1gg5e_BpI2sRBvmvopzT3_CuKmrwIw",
  authDomain: "notenest01-a3753.firebaseapp.com",
  projectId: "notenest01-a3753",
  storageBucket: "notenest01-a3753.firebasestorage.app",
  messagingSenderId: "1099341016364",
  appId: "1:1099341016364:web:7066d65f454f13fc595089"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);