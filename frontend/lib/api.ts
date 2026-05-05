const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

type RequestOptions = RequestInit & {
  token?: string | null;
};

export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store"
  });

  const body = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    const message = body?.error?.message || "Erro ao comunicar com a API";
    throw new Error(message);
  }

  return body as T;
}

export async function safeApiFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    return await apiFetch<T>(path);
  } catch {
    return fallback;
  }
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("coffelog_token");
}

export function setToken(token: string) {
  window.localStorage.setItem("coffelog_token", token);
  window.dispatchEvent(new Event("coffelog-auth-change"));
}

export function clearToken() {
  window.localStorage.removeItem("coffelog_token");
  window.dispatchEvent(new Event("coffelog-auth-change"));
}
