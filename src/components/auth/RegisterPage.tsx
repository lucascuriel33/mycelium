"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Password strength
  const strength = (() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = [
    "bg-neu-muted",
    "bg-red-400",
    "bg-amber-400",
    "bg-neu-accent",
    "bg-neu-accent-secondary",
  ][strength];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Registration failed");
      }

      window.location.href = "/login?registered=true";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-neu-bg flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* ── Logo ── */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 rounded-full shadow-neu-ext flex items-center justify-center mb-4">
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-neu-accent" fill="currentColor">
              <path d="M12 2C6.48 2 2 5.58 2 10c0 3.07 2.13 5.72 5.2 7.08-.14.85-.52 2.45-1.17 3.45a.5.5 0 00.43.75h11.08a.5.5 0 00.43-.75c-.65-1-1.03-2.6-1.17-3.45C19.87 15.72 22 13.07 22 10c0-4.42-4.48-8-10-8z" />
            </svg>
          </div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-neu-fg">
            Create Account
          </h1>
          <p className="font-body text-sm text-neu-muted mt-1">
            Join the Mycelium community
          </p>
        </div>

        {/* ── Form Card ── */}
        <div className="neu-card p-8">
          {error && (
            <div className="mb-6 p-4 rounded-base shadow-neu-inset bg-red-50/30">
              <p className="font-body text-sm text-red-500 flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                {error}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-body text-sm font-medium text-neu-fg">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="neu-input"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="reg-email" className="font-body text-sm font-medium text-neu-fg">
                Email
              </label>
              <input
                id="reg-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="neu-input"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label htmlFor="reg-password" className="font-body text-sm font-medium text-neu-fg">
                Password
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="neu-input pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full
                             shadow-neu-ext-sm flex items-center justify-center
                             text-neu-muted hover:text-neu-accent
                             transition-all duration-neu ease-neu
                             hover:shadow-neu-ext hover:-translate-y-[1px]
                             active:shadow-neu-inset"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>

              {/* Strength meter */}
              {password.length > 0 && (
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex-1 flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300
                                   ${i <= strength ? strengthColor : "shadow-neu-inset"}`}
                      />
                    ))}
                  </div>
                  <span className="font-body text-xs text-neu-muted">
                    {strengthLabel}
                  </span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-2">
              <label htmlFor="confirm" className="font-body text-sm font-medium text-neu-fg">
                Confirm Password
              </label>
              <input
                id="confirm"
                type="password"
                required
                autoComplete="new-password"
                placeholder="••••••••"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="neu-input"
              />
              {confirm.length > 0 && password !== confirm && (
                <p className="font-body text-xs text-red-400 mt-0.5">
                  Passwords do not match
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="neu-btn-accent w-full justify-center py-3.5 mt-2
                         disabled:opacity-60 disabled:cursor-not-allowed
                         disabled:shadow-neu-inset disabled:translate-y-0"
            >
              {isLoading ? (
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                "Create Account"
              )}
            </button>
          </form>
        </div>

        <p className="text-center font-body text-sm text-neu-muted mt-6">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-neu-accent hover:text-neu-accent-light transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
