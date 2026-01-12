import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCliYGmOBqdKEjP4dGjFofbMZdtTlRytww",
  authDomain: "glfci-pinlan.firebaseapp.com",
  projectId: "glfci-pinlan",
  storageBucket: "glfci-pinlan.firebasestorage.app",
  messagingSenderId: "474120208696",
  appId: "1:474120208696:web:3c002f34cc7f45dd81c1cd"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);