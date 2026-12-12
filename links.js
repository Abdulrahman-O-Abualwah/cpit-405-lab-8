// Small helper module that stores short links in localStorage
const STORAGE_KEY = "shortLinks";

export function loadLinks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveLinks(links) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
}

export function randomCode(length = 6) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function isValidUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

// Full short URL that works with BrowserRouter on any host
export function shortUrl(code) {
  const base = window.location.origin + window.location.pathname.replace(/\/(about|s\/.*)?$/, "");
  return `${base.replace(/\/$/, "")}/s/${code}`;
}
