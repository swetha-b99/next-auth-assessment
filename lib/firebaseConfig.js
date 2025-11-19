import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBxE6naKxN4n9TWkW9f4Fo0i--nxUfsRP4",
  authDomain: "a-new-login-app.firebaseapp.com",
  projectId: "a-new-login-app",
  storageBucket: "a-new-login-app.firebasestorage.app",
  messagingSenderId: "648842918236",
  appId: "1:648842918236:web:33c4699c48e56b1b836999",
  measurementId: "G-KQ39D44KFW"
};

// To avoid re-initializing the app during Next.js hot reload
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// To set up Firebase Authentication
const auth = getAuth(app);

export { app, auth };
