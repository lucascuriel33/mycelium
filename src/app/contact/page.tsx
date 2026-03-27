"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: integrate with email service
    console.log("Contact:", form);
    setSent(true);
  }

  return (
    <main className="min-h-screen bg-neu-bg">
      <section className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-body font-medium text-neu-accent uppercase tracking-[0.2em] mb-2 block">
            Hablemos
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-neu-fg">
            Contacto
          </h1>
          <p className="font-body text-neu-muted mt-3">
            ¿Tenés alguna pregunta? Estamos para ayudarte.
          </p>
        </div>

        <div className="neu-card p-8">
          {sent ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full shadow-neu-inset-deep mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-neu-accent-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-display font-bold text-xl text-neu-fg mb-2">
                ¡Mensaje Enviado!
              </h2>
              <p className="font-body text-sm text-neu-muted">
                Te responderemos a la brevedad.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="block font-body text-sm font-medium text-neu-fg mb-2">
                  Nombre
                </label>
                <input
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Tu nombre"
                  required
                  className="neu-input"
                />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-neu-fg mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="tu@email.com"
                  required
                  className="neu-input"
                />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-neu-fg mb-2">
                  Mensaje
                </label>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  placeholder="¿En qué podemos ayudarte?"
                  rows={5}
                  required
                  className="neu-input resize-y"
                />
              </div>
              <button type="submit" className="neu-btn-accent w-full justify-center py-3.5">
                Enviar Mensaje
              </button>
            </form>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {[
            { icon: "📧", label: "Email", value: "hola@mycelium.store" },
            { icon: "📍", label: "Ubicación", value: "Montevideo, Uruguay" },
            { icon: "⏰", label: "Horario", value: "Lun-Vie 9:00-18:00" },
          ].map((item) => (
            <div key={item.label} className="neu-card p-5 text-center">
              <span className="text-xl mb-2 block">{item.icon}</span>
              <p className="font-display font-bold text-sm text-neu-fg">{item.label}</p>
              <p className="font-body text-xs text-neu-muted mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
