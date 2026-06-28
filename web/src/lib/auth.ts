// web/src/lib/auth.ts
const TOKEN_KEY = "farmlink_token";
const ROLE_KEY = "farmlink_role";

export function saveAuth(token: string, role: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(ROLE_KEY, role);
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getRole() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ROLE_KEY);
}

export function clearAuth() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ROLE_KEY);
}

export function dashboardPathForRole(role: string) {
  switch (role) {
    case "FARMER":
      return "/dashboard/farmer";
    case "VETERINARY":
      return "/dashboard/veterinary";
    case "MEATCO":
      return "/dashboard/meatco";
    case "AGRIBANK":
      return "/dashboard/agribank";
    case "ADMIN":
      return "/dashboard/admin";
    default:
      return "/dashboard/farmer";
  }
}