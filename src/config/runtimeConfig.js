const DEFAULT_API_URL = "http://localhost:8080";

const runtimeApiUrl =
  typeof window !== "undefined" &&
  window.__APP_CONFIG__ &&
  window.__APP_CONFIG__.API_URL;

export const API_URL = (runtimeApiUrl || process.env.REACT_APP_API_URL || DEFAULT_API_URL).replace(/\/+$/, "");

export const buildApiUrl = (path = "") => {
  const normalizedPath = String(path).replace(/^\/+/, "");

  return normalizedPath ? `${API_URL}/${normalizedPath}` : API_URL;
};
