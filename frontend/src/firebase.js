import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA0nO1P3evVXbR_rn2p3sgMBMIvTsCec1c",
  authDomain: "projeto-48e8c.firebaseapp.com",
  projectId: "projeto-48e8c",
  storageBucket: "projeto-48e8c.firebasestorage.app",
  messagingSenderId: "795378944348",
  appId: "1:795378944348:web:7cd498b4ab2e29fcd9d999",
  measurementId: "G-Q9CVHJP10P"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };
