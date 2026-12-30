const AUTH_KEY = "e-event-hub-session";

export function isAuthenticated() {
  return sessionStorage.getItem(AUTH_KEY) !== null;
}

export function signIn(email) {
  sessionStorage.setItem(AUTH_KEY, email);
}

export function signOut() {
  sessionStorage.removeItem(AUTH_KEY);
}
