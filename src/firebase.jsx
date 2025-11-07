import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
apiKey: "AIzaSyCgalrm8bw0dMss4eAhPmswsamcAg6KysI",
authDomain: "login-signup-abd86.firebaseapp.com",
projectId: "login-signup-abd86",
storageBucket: "login-signup-abd86.firebasestorage.app",
messagingSenderId: "333235835151",
appId: "1:333235835151:web:e219ec77c4ecf489cdae7a",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
