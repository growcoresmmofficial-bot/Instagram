
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyD3iAFXtqJirkxsC_YrKXVXOFH_WhUYbmA",
  authDomain: "passcollect-396c0.firebaseapp.com",
  databaseURL: "https://passcollect-396c0-default-rtdb.firebaseio.com/",
  projectId: "passcollect-396c0",
  storageBucket: "passcollect-396c0.firebasestorage.app",
  messagingSenderId: "807155846154",
  appId: "1:807155846154:web:f1e8f1e547024700bf63f3",
  measurementId: "G-VDEDGWWQDM"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export default app;
