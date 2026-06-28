// shared/types/user.ts
import type { Role } from "../constants/roles";

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  role: Role;
  region?: string;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}