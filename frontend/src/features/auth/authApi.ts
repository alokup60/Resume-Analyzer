export interface AuthUser {
  id: string;
  name: string;
  email: string;
  providers: ("email" | "google")[];
}

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim().replace(/\/$/, "") ?? "";

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${API_BASE}/api/v1/auth${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = (await res.json().catch(() => ({}))) as {
    message?: string;
  } & T;

  if (!res.ok) {
    throw new Error(data.message ?? "Authentication request failed.");
  }

  return data;
}

export const authApi = {
  register(input: { name: string; email: string; password: string; turnstileToken?: string }) {
    return request<{ user: AuthUser }>("/register", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  login(input: { email: string; password: string; turnstileToken?: string }) {
    return request<{ user: AuthUser }>("/login", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  googleLogin(idToken: string) {
    return request<{ user: AuthUser }>("/google", {
      method: "POST",
      body: JSON.stringify({ idToken }),
    });
  },

  logout() {
    return request<{ message: string }>("/logout", {
      method: "POST",
    });
  },

  me() {
    return request<{ user: AuthUser }>("/me", {
      method: "GET",
    });
  },

  refresh() {
    return request<{ user: AuthUser }>("/refresh", {
      method: "POST",
    });
  },

  forgotPassword(email: string, turnstileToken?: string) {
    return request<{ message: string }>("/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email, turnstileToken }),
    });
  },

  resetPassword(token: string, password: string) {
    return request<{ message: string }>("/reset-password", {
      method: "POST",
      body: JSON.stringify({ token, password }),
    });
  },
};
