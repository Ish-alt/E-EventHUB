import { isAuthenticated, signIn } from "./auth-state.js";

const USERS_KEY = "e-event-hub-users";
const loginForm = document.querySelector("#login-form");
const signupForm = document.querySelector("#signup-form");
const loginMessage = document.querySelector("#login-message");

function getUsers() {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  if (!Array.isArray(users)) {
    throw new TypeError("Saved accounts must be an array.");
  }
  return users;
}

function showForm(name) {
  document.querySelector("#login-panel").hidden = name !== "login";
  document.querySelector("#signup-panel").hidden = name !== "signup";
}

function openDashboard() {
  const next = new URLSearchParams(location.search).get("next");
  location.replace(next === "create" ? "index.html#create" : "index.html");
}

function finishLogin(email) {
  signIn(email);
  openDashboard();
}

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const user = {
    name: document.querySelector("#signup-name").value.trim(),
    email: document.querySelector("#signup-email").value.trim().toLowerCase(),
    password: document.querySelector("#signup-password").value
  };
  const users = getUsers();
  const existingUser = users.find((account) => account.email === user.email);

  if (existingUser) {
    loginMessage.textContent = "This email already has an account. Enter its password to log in.";
    document.querySelector("#login-email").value = user.email;
    showForm("login");
    return;
  }

  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  finishLogin(user.email);
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.querySelector("#login-email").value.trim().toLowerCase();
  const password = document.querySelector("#login-password").value;
  const user = getUsers().find((account) => account.email === email && account.password === password);

  if (!user) {
    loginMessage.textContent = "Account not found. Sign up on this page first.";
    return;
  }

  finishLogin(user.email);
});

document.querySelectorAll("[data-show]").forEach((button) => {
  button.addEventListener("click", () => showForm(button.dataset.show));
});

if (isAuthenticated()) {
  openDashboard();
} else {
  showForm(document.body.dataset.start);
}
