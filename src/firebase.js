import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDDCC-ltoNYiOrWoRIu650Uys0gWd42KLo",
  authDomain: "horticola-f5eaa.firebaseapp.com",
  projectId: "horticola-f5eaa",
  storageBucket: "horticola-f5eaa.firebasestorage.app",
  messagingSenderId: "951452829485",
  appId: "1:951452829485:web:a9971a0662ffb27cb475a4",
  measurementId: "G-ZD77F4FJ7H"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
export { app, analytics };
