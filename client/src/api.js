export const API_URL = import.meta.env.VITE_API_URL; // move to an env variable before deploying

const TOKEN_KEY = "token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export function logout() {
  clearToken();
  window.location.href = "/login";
}

// Use this instead of fetch for every protected API call.
// Sends the token, and sends the user to /login if it's missing or expired.
export async function authFetch(url, options = {}) {
  const token = getToken();
  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (response.status === 401) logout();
  return response;
}
