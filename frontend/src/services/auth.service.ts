import { api } from "./api";
import { ApiResponse, User } from "../types";

interface AuthResult {
  user: User;
  token: string;
}

export const authService = {
  async register(name: string, email: string, password: string) {
    const res = await api.post<ApiResponse<AuthResult>>("/auth/register", {
      name,
      email,
      password,
    });
    return res.data.data;
  },

  async login(email: string, password: string) {
    const res = await api.post<ApiResponse<AuthResult>>("/auth/login", {
      email,
      password,
    });
    return res.data.data;
  },

  async getProfile() {
    const res = await api.get<ApiResponse<User>>("/auth/profile");
    return res.data.data;
  },
};
