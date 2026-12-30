import { isAuthenticated } from "./auth-state.js";

location.replace(isAuthenticated() ? "home.html#create" : "Login.html?next=create");
