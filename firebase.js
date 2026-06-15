import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

// ======================
// FIREBASE CONFIG
// ======================

const firebaseConfig = {
  apiKey: "AIzaSyDKZ1okitzqvk-FraGAJ6L3adORuWiXK9o",
  authDomain: "signup-33a41.firebaseapp.com",
  projectId: "signup-33a41",
  storageBucket: "signup-33a41.firebasestorage.app",
  messagingSenderId: "402858657808",
  appId: "1:402858657808:web:f228734808d12171126295"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ======================
// EMAILJS INIT
// ======================

emailjs.init("7IlpVup-Vo9ADDQv9JV2T");

// ======================
// SIGNUP
// ======================

const signupBtn = document.getElementById("signupBtn");

if (signupBtn) {

  signupBtn.addEventListener("click", async () => {

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {

      console.log("Creating account...");

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      localStorage.setItem("userName", name);

      console.log("Sending welcome email...");

      await emailjs.send(
        "service_ojtmjto",
        "template_f9ayqv9",
        {
          name: name,
          email: email,
          title: "Welcome To DoorAuth 🚀",
          message: "Thank you for signing up with DoorAuth. Your account has been created successfully."
        }
      );

      alert("✅ Account Created Successfully!");
      alert("📧 Welcome Email Sent!");

    } catch (error) {

      console.error("SIGNUP ERROR:", error);

      if (error.code === "auth/email-already-in-use") {

        alert("⚠️ This email is already registered. Please Login.");

      } else {

        alert(error.message);

      }

    }

  });

}

// ======================
// LOGIN
// ======================

const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {

  loginBtn.addEventListener("click", async () => {

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {

      alert("Please enter email and password");
      return;

    }

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      localStorage.setItem(
        "userName",
        email.split("@")[0]
      );

      alert("🎉 Login Successful!");

      window.location.href = "welcome.html";

    } catch (error) {

      console.error("LOGIN ERROR:", error);

      alert(error.message);

    }

  });

}