export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface StoredUser {
  id: string;
  email: string;
  createdAt?: string;
}

export function getStoredUser(): StoredUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("staas_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function getStoredApiKey(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("staas_api_key");
}

export function setAuthSession(user: StoredUser, apiKey: string | null) {
  if (typeof window === "undefined") return;
  localStorage.setItem("staas_user", JSON.stringify(user));
  if (apiKey) {
    localStorage.setItem("staas_api_key", apiKey);
  }
}

export function clearAuthSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("staas_user");
  localStorage.removeItem("staas_api_key");
}

export function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const apiKey = getStoredApiKey();
  const user = getStoredUser();
  if (apiKey) headers["x-api-key"] = apiKey;
  if (user?.id) headers["x-user-id"] = user.id;
  return headers;
}
