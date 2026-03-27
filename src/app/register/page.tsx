"use client";
import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const strength = (() => {
    const p = form.password;
    if (!p) return { pct: 0, label: "", color: "" };
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return [
      { pct: 25, label: "Débil", color: "#EF4444" },
      { pct: 50, label: "Regular", color: "#F59E0B" },
      { pct: 75, label: "Buena", color: "#6C63FF" },
      { pct: 100, label: "Fuerte", color: "#38B2AC" },
    ][s - 1] ?? { pct: 10, label: "Muy corta", color: "#EF4444" };
  })();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirm) { setError("Las contraseñas no coinciden."); return; }
    setLoading(true); setError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });
      const data = await res.json() as Record<string, any>;
      if (!res.ok) { setError(data.error || "Error al crear la cuenta."); return; }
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
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-neu-fg">Crear Cuenta</h1>
          <p className="font-body text-sm text-neu-muted mt-1">Únete a la comunidad Mycelium</p>
        </div>
        <div className="neu-card p-8">
          {error && <div className="mb-6 p-4 rounded-inner shadow-neu-inset bg-red-50/50"><p className="font-body text-sm text-red-600">{error}</p></div>}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div><label className="block font-body text-sm font-medium text-neu-fg mb-2">Nombre Completo</label><input type="text" value={form.name} onChange={update("name")} placeholder="Juan Pérez" required className="neu-input" /></div>
            <div><label className="block font-body text-sm font-medium text-neu-fg mb-2">Email</label><input type="email" value={form.email} onChange={update("email")} placeholder="tu@email.com" required className="neu-input" /></div>
            <div><label className="block font-body text-sm font-medium text-neu-fg mb-2">Contraseña</label>
              <input type={showPw?"text":"password"} value={form.password} onChange={update("password")} placeholder="Mín. 8 caracteres" required minLength={8} className="neu-input" />
              {form.password && <div className="mt-2 flex items-center gap-3"><div className="flex-1 h-1.5 rounded-full shadow-neu-inset overflow-hidden"><div className="h-full rounded-full transition-all duration-300" style={{width:`${strength.pct}%`,background:strength.color}}/></div><span className="font-body text-[11px] font-medium" style={{color:strength.color}}>{strength.label}</span></div>}
            </div>
            <div><label className="block font-body text-sm font-medium text-neu-fg mb-2">Confirmar Contraseña</label>
              <input type="password" value={form.confirm} onChange={update("confirm")} placeholder="••••••••" required className={`neu-input ${form.confirm && form.confirm !== form.password ? "ring-2 ring-red-400 ring-offset-2 ring-offset-neu-bg" : ""}`} />
            </div>
            <button type="submit" disabled={loading} className="neu-btn-accent w-full justify-center py-3.5 mt-1 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg> : "Crear Cuenta"}
            </button>
          </form>
        </div>
        <p className="text-center font-body text-sm text-neu-muted mt-6">¿Ya tenés cuenta? <Link href="/login" className="font-medium text-neu-accent hover:text-neu-accent-light transition-colors">Iniciar sesión</Link></p>
      </div>
    </main>
  );
}
