import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAwKHOJloswzPyW-xDaE_K8JbVvXQRpEVY",
  authDomain: "travelmate-bdd14.firebaseapp.com",
  databaseURL: "https://travelmate-bdd14-default-rtdb.firebaseio.com",
  projectId: "travelmate-bdd14",
  storageBucket: "travelmate-bdd14.appspot.com",
  messagingSenderId: "241982466069",
  appId: "1:241982466069:web:c72d5c09974d62309d061c",
};

// Initialize app
const app = initializeApp(firebaseConfig);

// Force database connection explicitly
let db;
try {
  db = getDatabase(app);
  console.log("Realtime Database initialized successfully:", db);
} catch (err) {
  console.error("Failed to initialize Realtime Database:", err);
}

const auth = getAuth(app);

export { auth, db };
