export function saveAuth(token, user) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function getUser() {
  return JSON.parse(localStorage.getItem("user") || "null");
}

export function isAdmin() {
  const u = getUser();
  return u?.isAdmin;
}
