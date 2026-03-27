import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-neu-bg">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-body font-medium text-neu-accent uppercase tracking-[0.2em] mb-2 block">
            Nuestra Historia
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-neu-fg">
            Sobre Mycelium
          </h1>
          <p className="font-body text-neu-muted mt-4 max-w-2xl mx-auto leading-relaxed">
            Somos una tienda especializada en productos micológicos orgánicos,
            dedicada a acercar el fascinante mundo de los hongos a cultivadores,
            investigadores y entusiastas del bienestar.
          </p>
        </div>

        <div className="neu-card p-8 sm:p-10 mb-8">
          <h2 className="font-display font-extrabold text-xl tracking-tight text-neu-fg mb-4">
            Nuestra Misión
          </h2>
          <p className="font-body text-neu-fg leading-relaxed mb-4">
            En Mycelium creemos que el cultivo de hongos es una de las prácticas más
            accesibles y gratificantes que cualquier persona puede adoptar. Nuestra misión
            es proveer productos de la más alta calidad — desde kits de cultivo hasta
            suministros de laboratorio y extractos medicinales — para que puedas explorar
            la micología desde tu hogar.
          </p>
          <p className="font-body text-neu-fg leading-relaxed">
            Trabajamos con productores locales y orgánicos certificados para garantizar
            que cada producto que ofrecemos cumple con los estándares más exigentes de
            pureza y sostenibilidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            {
              icon: "🌿",
              title: "100% Orgánico",
              desc: "Todos nuestros productos son orgánicos certificados, libres de químicos y pesticidas.",
            },
            {
              icon: "🔬",
              title: "Calidad de Laboratorio",
              desc: "Suministros profesionales con los más altos estándares de esterilidad y pureza.",
            },
            {
              icon: "📦",
              title: "Envío Seguro",
              desc: "Empaque especializado para garantizar que tus productos lleguen en perfectas condiciones.",
            },
          ].map((item) => (
            <div key={item.title} className="neu-card p-6 text-center">
              <div className="w-14 h-14 rounded-full shadow-neu-inset-deep mx-auto mb-4 flex items-center justify-center text-2xl">
                {item.icon}
              </div>
              <h3 className="font-display font-bold text-base text-neu-fg mb-2">
                {item.title}
              </h3>
              <p className="font-body text-sm text-neu-muted leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="neu-card p-8 sm:p-10">
          <h2 className="font-display font-extrabold text-xl tracking-tight text-neu-fg mb-4">
            ¿Por Qué Elegirnos?
          </h2>
          <div className="font-body text-neu-fg leading-relaxed space-y-3">
            <p>
              Con años de experiencia en micología, nuestro equipo está comprometido
              a brindarte no solo los mejores productos, sino también el conocimiento
              necesario para que tengas éxito en tu aventura micológica.
            </p>
            <p>
              Desde nuestro blog con guías detalladas hasta nuestro soporte personalizado,
              estamos aquí para acompañarte en cada paso del camino.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
