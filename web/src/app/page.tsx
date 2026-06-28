"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost } from "@/lib/api";
import { saveAuth, dashboardPathForRole } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("farmer@farmlink.na");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await apiPost("/auth/login", { email, password });

      if (!data.token) {
        setError(data.message || "Login failed");
        return;
      }

      saveAuth(data.token, data.user.role);
      router.push(dashboardPathForRole(data.user.role));
    } catch {
      setError("Unable to connect to API");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow"
      >
        <h1 className="text-3xl font-bold text-green-800">FarmLink Namibia</h1>
        <p className="mt-2 text-gray-600">Sign in to your account</p>

        {error ? (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        ) : null}

        <label className="mt-6 block text-sm font-medium text-gray-700">
          Email
          <input
            className="mt-2 w-full rounded-xl border px-4 py-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
        </label>

        <label className="mt-4 block text-sm font-medium text-gray-700">
          Password
          <input
            className="mt-2 w-full rounded-xl border px-4 py-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-green-700 py-3 font-semibold text-white"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </main>
  );
}