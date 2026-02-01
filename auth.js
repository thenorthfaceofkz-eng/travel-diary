import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// ===== РЕГИСТРАЦИЯ =====
const registerForm = document.getElementById("register-form");

if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = registerForm.email.value;
    const password = registerForm.password.value;

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Регистрация успешна!");
        window.location.href = "index.html"; // после регистрации редирект на вход
      })
      .catch((error) => {
        alert(error.message);
      });
  });
}

// ===== ВХОД =====
const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = loginForm.email.value;
    const password = loginForm.password.value;

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        window.location.href = "trips.html"; // после входа редирект на список путешествий
      })
      .catch((error) => {
        alert("Ошибка входа: " + error.message);
      });
  });
}

// ===== ВЫХОД =====
const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    signOut(auth)
      .then(() => {
        window.location.href = "index.html";
      })
      .catch((error) => {
        alert("Ошибка выхода: " + error.message);
      });
  });
}
