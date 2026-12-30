import { isAuthenticated } from "./auth-state.js";

location.replace(isAuthenticated() ? "index.html#create" : "Login.html?next=create");
