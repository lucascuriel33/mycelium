import Link from "next/link";

export default function CheckoutSuccessPage() {
  return (
    <main className="min-h-screen bg-neu-bg flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md text-center">
        <div className="neu-card p-10">
          <div className="w-20 h-20 rounded-full shadow-neu-inset-deep mx-auto mb-6 flex items-center justify-center">
            <svg className="w-10 h-10 text-neu-accent-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
          </div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-neu-fg mb-2">¡Pedido Confirmado!</h1>
          <p className="font-body text-sm text-neu-muted mb-8 leading-relaxed">Gracias por tu compra. Recibirás un email de confirmación con los detalles de tu pedido.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/products" className="neu-btn text-sm">Seguir Comprando</Link>
            <Link href="/" className="neu-btn-accent text-sm">Volver al Inicio</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
