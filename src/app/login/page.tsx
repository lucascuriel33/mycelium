"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json() as Record<string, any>;
      if (!res.ok) { setError(data.error || "Email o contraseña inválidos."); return; }
      window.location.href = "/";
    } catch { setError("Error del servidor. Intentá de nuevo."); }
    finally { setLoading(false); }
  }

  return (
    <main className="min-h-screen bg-neu-bg flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 rounded-full shadow-neu-ext flex items-center justify-center mb-4">
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-neu-accent" fill="currentColor"><path d="M12 2C6.48 2 2 5.58 2 10c0 3.07 2.13 5.72 5.2 7.08-.14.85-.52 2.45-1.17 3.45a.5.5 0 00.43.75h11.08a.5.5 0 00.43-.75c-.65-1-1.03-2.6-1.17-3.45C19.87 15.72 22 13.07 22 10c0-4.42-4.48-8-10-8z"/></svg>
          </div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-neu-fg">Bienvenido de Vuelta</h1>
          <p className="font-body text-sm text-neu-muted mt-1">Ingresá a tu cuenta Mycelium</p>
        </div>
        <div className="neu-card p-8">
          {error && (
            <div className="mb-6 p-4 rounded-inner shadow-neu-inset bg-red-50/50">
              <p className="font-body text-sm text-red-600 flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/></svg>
                {error}
              </p>
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block font-body text-sm font-medium text-neu-fg mb-2">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@email.com" required className="neu-input" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-body text-sm font-medium text-neu-fg">Contraseña</label>
                <Link href="/forgot-password" className="font-body text-xs text-neu-accent hover:text-neu-accent-light transition-colors">¿Olvidaste tu contraseña?</Link>
              </div>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required className="neu-input pr-11" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-neu-muted hover:text-neu-accent transition-colors" aria-label={showPassword ? "Ocultar" : "Mostrar"}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d={showPassword ? "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M3 3l18 18" : "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"} /></svg>
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="neu-btn-accent w-full justify-center py-3.5 mt-1 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg> : "Iniciar Sesión"}
            </button>
          </form>
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-[2px] rounded-full shadow-neu-inset" />
            <span className="font-body text-xs text-neu-muted">o continuá con</span>
            <div className="flex-1 h-[2px] rounded-full shadow-neu-inset" />
          </div>
          <div className="flex gap-3">
            <button className="neu-btn flex-1 justify-center py-3 text-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Google
            </button>
            <button className="neu-btn flex-1 justify-center py-3 text-sm">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              GitHub
            </button>
          </div>
        </div>
        <p className="text-center font-body text-sm text-neu-muted mt-6">¿No tenés cuenta? <Link href="/register" className="font-medium text-neu-accent hover:text-neu-accent-light transition-colors">Crear una</Link></p>
      </div>
    </main>
  );
}
