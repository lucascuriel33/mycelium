"use client";
import { useEffect } from "react";

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="neu-card p-10 max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full shadow-neu-inset-deep mx-auto mb-5 flex items-center justify-center">
          <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/></svg>
        </div>
        <h2 className="font-display font-extrabold text-xl tracking-tight text-neu-fg mb-2">Algo salió mal</h2>
        <p className="font-body text-sm text-neu-muted mb-6 leading-relaxed">{error.message || "Ocurrió un error inesperado. Por favor intentá de nuevo."}</p>
        <div className="flex justify-center gap-3">
          <button onClick={reset} className="neu-btn-accent text-sm">Reintentar</button>
          <a href="/" className="neu-btn text-sm">Ir al Inicio</a>
        </div>
      </div>
    </main>
  );
}
