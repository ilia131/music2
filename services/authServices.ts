const API_URL = "http://127.0.0.1:8000/api";

export interface LoginPayload {
  email: string;
  password: string;
}

export class AuthService {
  static async login(data: LoginPayload) {
    const res = await fetch(`${API_URL}/jwt/create/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      throw new Error("Login failed");
    }

    return res.json(); // { access, refresh }
  }

  static async refresh(refresh: string) {
    return fetch(`${API_URL}/jwt/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    }).then((r) => r.json());
  }

  static async logout(refresh: string) {
    return fetch(`${API_URL}/logout/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
  }
}
