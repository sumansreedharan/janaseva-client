"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

type LoginResponse = {
  success?: boolean;
  message?: string;
  data?: {
    token?: string;
    officer?: {
      id: string;
      name: string;
      email: string;
      role: string;
    };
  };
};

export default function Home() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const result: LoginResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Invalid email or password");
      }

      const token = result.data?.token;

      if (!token) {
        throw new Error("Authentication token was not received");
      }

      sessionStorage.setItem("janaseva_token", token);

      if (result.data?.officer) {
        sessionStorage.setItem(
          "janaseva_officer",
          JSON.stringify(result.data.officer)
        );
      }

      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
        {/* Left section */}
        <section className="hidden flex-col justify-between bg-slate-900 p-12 text-white md:flex">
          <div>
            <div className="mb-12 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-xl font-bold">
                J
              </div>
              <span className="text-2xl font-semibold">Janaseva</span>
            </div>

            <h1 className="text-4xl font-bold leading-tight">
              Simplifying public service workflows.
            </h1>

            <p className="mt-6 leading-7 text-slate-300">
              A unified workspace for government officers to review
              applications, manage workflows and make informed decisions
              with AI assistance.
            </p>
          </div>

          <div className="border-t border-slate-700 pt-6">
            <p className="text-sm text-slate-400">
              Government Application Workflow Management
            </p>
          </div>
        </section>

        {/* Login section */}
        <section className="flex flex-col justify-center px-7 py-12 sm:px-12">
          <div className="mb-8 md:hidden">
            <h1 className="text-2xl font-bold text-slate-900">
              Janaseva
            </h1>
          </div>

          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
              Officer Portal
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Welcome back
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Sign in to access your application dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                required
                autoComplete="username"
                disabled={loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="officer@example.com"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-slate-50 disabled:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                disabled={loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-slate-50 disabled:text-slate-500"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              aria-busy={loading}
              className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-75"
            >
              {loading ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-90"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Signing in...</span>
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-slate-400">
            Janaseva · Government Application Workflow System
          </p>
        </section>
      </div>
    </main>
  );
}