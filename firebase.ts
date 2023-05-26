import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBtYKMrRpOCoeSi4g06AD652g-SFoacMGI",
  authDomain: "chatgpt-fs.firebaseapp.com",
  projectId: "chatgpt-fs",
  storageBucket: "chatgpt-fs.appspot.com",
  messagingSenderId: "129871864723",
  appId: "1:129871864723:web:631938290798c56503be66",
  measurementId: "G-2RD4WJERVH",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

export { db, analytics };
