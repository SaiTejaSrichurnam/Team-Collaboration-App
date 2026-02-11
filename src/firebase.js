import { initializeApp } from "firebase/app"; 
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyAwBEs3dNhxjNU6aPTpaylQhUjepWIOwOc",
  authDomain: "slack-clone-yt-7f2b6.firebaseapp.com",
  projectId: "slack-clone-yt-7f2b6",
  storageBucket: "slack-clone-yt-7f2b6.firebasestorage.app",
  messagingSenderId: "298987107262",
  appId: "1:298987107262:web:3b2db11dcbe610ba38bfef",
  measurementId: "G-6EZ03V76DR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, db };