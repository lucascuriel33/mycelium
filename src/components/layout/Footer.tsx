"use client";

import Link from "next/link";

const FOOTER_LINKS = {
  Tienda: [
    { label: "Todos los Productos", href: "/products" },
    { label: "Kits de Cultivo", href: "/products?category=kits" },
    { label: "Suministros de Lab", href: "/products?category=lab" },
    { label: "Extractos", href: "/products?category=extracts" },
  ],
  Empresa: [
    { label: "Nosotros", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contacto", href: "/contact" },
  ],
  Soporte: [
    { label: "Preguntas Frecuentes", href: "/faq" },
    { label: "Envíos y Devoluciones", href: "/shipping" },
    { label: "Privacidad", href: "/privacy" },
    { label: "Términos", href: "/terms" },
  ],
};

const SOCIAL_ICONS = [
  { label: "Instagram", href: "#", path: "M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm5.25-2a.75.75 0 110 1.5.75.75 0 010-1.5z" },
  { label: "Twitter", href: "#", path: "M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.32 3.91A12.16 12.16 0 013.15 4.8a4.28 4.28 0 001.33 5.71c-.7-.02-1.37-.21-1.95-.53v.05a4.28 4.28 0 003.43 4.19 4.28 4.28 0 01-1.93.07 4.29 4.29 0 004 2.97A8.59 8.59 0 012 19.54a12.13 12.13 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0022.46 6z" },
  { label: "YouTube", href: "#", path: "M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29.94 29.94 0 001 12a29.94 29.94 0 00.46 5.58 2.78 2.78 0 001.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 001.94-2A29.94 29.94 0 0023 12a29.94 29.94 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" },
];

export default function Footer() {
  return (
    <footer className="w-full mt-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="neu-card p-8 sm:p-10 flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
          <div className="flex-shrink-0">
            <div className="w-14 h-14 rounded-full shadow-neu-inset-deep flex items-center justify-center">
              <svg className="w-6 h-6 text-neu-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </div>
          </div>
          <div className="flex-1 text-center lg:text-left">
            <h3 className="font-display font-extrabold text-xl tracking-tight text-neu-fg">Únete a Nuestra Red Micelial</h3>
            <p className="font-body text-sm text-neu-muted mt-1">Recibí tips de cultivo, novedades y ofertas exclusivas.</p>
          </div>
          <div className="flex w-full sm:w-auto gap-3">
            <input type="email" placeholder="tu@email.com" className="neu-input flex-1 sm:w-64" aria-label="Email para newsletter" />
            <button className="neu-btn-accent flex-shrink-0 whitespace-nowrap">
              Suscribirse
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="neu-card p-8 sm:p-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full shadow-neu-inset flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-neu-accent" fill="currentColor">
                    <path d="M12 2C6.48 2 2 5.58 2 10c0 3.07 2.13 5.72 5.2 7.08-.14.85-.52 2.45-1.17 3.45a.5.5 0 00.43.75h11.08a.5.5 0 00.43-.75c-.65-1-1.03-2.6-1.17-3.45C19.87 15.72 22 13.07 22 10c0-4.42-4.48-8-10-8z" />
                  </svg>
                </div>
                <span className="font-display font-extrabold text-lg tracking-tight text-neu-fg">Mycelium</span>
              </div>
              <p className="font-body text-sm text-neu-muted leading-relaxed">Productos micológicos orgánicos premium para cultivadores, investigadores y entusiastas del bienestar.</p>
              <div className="flex items-center gap-2 mt-5">
                {SOCIAL_ICONS.map((social) => (
                  <a key={social.label} href={social.href} aria-label={social.label} className="w-9 h-9 rounded-full shadow-neu-ext-sm flex items-center justify-center text-neu-muted bg-neu-bg transition-all duration-neu ease-neu hover:text-neu-accent hover:shadow-neu-ext hover:-translate-y-[1px] active:shadow-neu-inset active:translate-y-[0.5px]">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d={social.path} /></svg>
                  </a>
                ))}
              </div>
            </div>
            {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="font-display font-bold text-sm text-neu-fg mb-4 uppercase tracking-wider">{heading}</h4>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="font-body text-sm text-neu-muted transition-colors duration-200 hover:text-neu-accent">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="h-[2px] rounded-full shadow-neu-inset my-8" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-body text-xs text-neu-muted">&copy; {new Date().getFullYear()} Mycelium. Todos los derechos reservados.</p>
            <div className="flex items-center gap-4">
              <span className="neu-badge"><svg className="w-3 h-3 mr-1 text-neu-accent-secondary" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>Pago Seguro</span>
              <span className="neu-badge"><svg className="w-3 h-3 mr-1 text-neu-accent-secondary" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z" /></svg>Orgánico Certificado</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
