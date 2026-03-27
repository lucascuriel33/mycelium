import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-neu-bg flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md text-center">
        <div className="neu-card p-10">
          <div className="w-20 h-20 rounded-full shadow-neu-inset-deep mx-auto mb-6 flex items-center justify-center">
            <span className="font-display font-extrabold text-3xl text-neu-accent">?</span>
          </div>
          <h1 className="font-display font-extrabold text-5xl tracking-tight text-neu-fg mb-2">404</h1>
          <p className="font-body text-base text-neu-muted mb-8">Esta página parece haberse perdido en el sustrato.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="neu-btn-accent text-sm">Volver al Inicio</Link>
            <Link href="/products" className="neu-btn text-sm">Ver Productos</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
