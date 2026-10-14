import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDE0_DBWa4cU4NO69a9eEPfMOj-uUC6eDc",
  authDomain: "safarah-app.firebaseapp.com",
  projectId: "safarah-app",
  storageBucket: "safarah-app.firebasestorage.app",
  messagingSenderId: "602339384115",
  appId: "1:602339384115:web:1e283b54736d3ec848fc46"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);