import Link from "next/link";

const nav = [
  { href: "#servicios", label: "Servicios" },
  { href: "#metodologia", label: "Metodología" },
  { href: "#industrias", label: "Industrias" },
  { href: "#equipo", label: "Quiénes Somos" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
];

export default function Page() {
  return (
    <main>
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-[var(--border)]">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img src="/logo-mark.svg" alt="Fire Control Consultores" className="h-8 w-8" />
            <span className="font-semibold text-lg text-primary">Fire Control</span>
            <span className="hidden md:inline text-sm text-gray-500">Consultores</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            {nav.map(i => (
              <a key={i.href} href={i.href} className="text-sm hover:text-primary">{i.label}</a>
            ))}
            <a href="#contacto" className="btn">Solicitar evaluación</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="section">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary">Fire Control Consultores</h1>
            <p className="mt-4 text-lg text-gray-600">
              Prevención de incendios y asesoría técnica para operaciones seguras y conformes a normativa chilena (NCh y requisitos locales).
            </p>
            <div className="mt-8 flex gap-4">
              <a href="#contacto" className="btn">Solicitar evaluación</a>
              <a href="#servicios" className="btn-outline">Ver servicios</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Diseño de red húmeda", "Estudio de carga de fuego", "Capacitaciones in-company"].map(b => (
                <span key={b} className="badge">{b}</span>
              ))}
            </div>
          </div>
          <div className="h-card">
            <img src="/logo-full.svg" alt="Fire Control Consultores" className="w-full h-auto" />
            <p className="mt-4 text-sm text-gray-500">
              Estilo visual limpio y técnico. Marca sobria pensada para un directorio senior.
            </p>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="section bg-[var(--muted)]">
        <div className="container">
          <h2 className="text-3xl font-semibold mb-8">Servicios</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { t: "Evaluación de riesgo", d: "Identificamos escenarios de incendio, probabilidad/impacto y priorizamos controles." },
              { t: "Análisis de vulnerabilidades", d: "Detectamos factores que agravan el riesgo (layout, procesos, almacenamiento) y proponemos mitigaciones." },
              { t: "Estudio de carga de combustible", d: "Cuantificación por área para diseño de protecciones y clasificación del riesgo." },
              { t: "Clasificación del riesgo", d: "Definimos categorías de riesgo para orientar selección de equipos y cumplimiento." },
              { t: "Protecciones activas", d: "Especificación y ubicación de extintores, red húmeda y otros según normativa." },
              { t: "Diseño y cálculos de red húmeda", d: "Cálculo hidráulico, memoria técnica, planos y listado de materiales." },
              { t: "Medición y verificación de red húmeda", d: "Pruebas de flujo y presión, puesta en marcha y reporte técnico." },
              { t: "Asesoría y charlas técnicas", d: "Capacitaciones, simulacros y actualización normativa para tu equipo." },
            ].map(card => (
              <div key={card.t} className="h-card">
                <h3 className="font-semibold">{card.t}</h3>
                <p className="mt-2 text-gray-600">{card.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metodología */}
      <section id="metodologia" className="section">
        <div className="container">
          <h2 className="text-3xl font-semibold mb-8">Metodología</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: "01", t: "Diagnóstico", d: "Levantamiento y revisión documental." },
              { n: "02", t: "Diseño", d: "Cálculos, memoria, planos y especificaciones." },
              { n: "03", t: "Implementación", d: "Acompañamiento a instalación y supervisión." },
              { n: "04", t: "Verificación & Capacitación", d: "Mediciones, actas y formación del personal." },
            ].map(step => (
              <div key={step.n} className="h-card">
                <span className="text-sm text-gray-500">{step.n}</span>
                <h3 className="mt-2 font-semibold">{step.t}</h3>
                <p className="mt-2 text-gray-600">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industrias */}
      <section id="industrias" className="section bg-[var(--muted)]">
        <div className="container">
          <h2 className="text-3xl font-semibold mb-6">Industrias que atendemos</h2>
          <div className="flex flex-wrap gap-3">
            {[
              "Alimentos y bebidas",
              "Logística y bodegas",
              "Retail",
              "Manufactura",
              "Edificios corporativos",
              "Residencial en altura",
            ].map(b => <span key={b} className="badge">{b}</span>)}
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section id="equipo" className="section">
        <div className="container">
          <h2 className="text-3xl font-semibold mb-8">Quiénes Somos</h2>
          <p className="text-gray-600 mb-6 max-w-3xl">
            Un equipo técnico con experiencia en normativa chilena y referencias NFPA para diseño hidráulico, operación y cumplimiento.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="h-card">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-[var(--muted)] border border-[var(--border)] flex items-center justify-center text-primary font-semibold">SA</div>
                <div>
                  <h3 className="font-semibold">Sergio Arpón</h3>
                  <p className="text-sm text-gray-600">Socio · Consultor</p>
                </div>
              </div>
              <p className="mt-3 text-gray-600 text-sm">
                Experiencia en gestión de riesgos y cumplimiento para operaciones industriales.
              </p>
              <a
                className="link mt-3 inline-flex"
                href="https://www.linkedin.com/in/sergio-arp%C3%B3n-898b6916a"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver LinkedIn
              </a>
            </div>
            {/* Más tarjetas de equipo se agregarán aquí */}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section bg-[var(--muted)]">
        <div className="container">
          <h2 className="text-3xl font-semibold mb-8">Preguntas Frecuentes</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              ["¿Trabajan con normativa NCh y requisitos municipales/aseguradoras?", "Sí, adecuamos diseños e informes a los requisitos locales y del cliente."],
              ["¿Pueden medir/verificar una red existente?", "Sí, realizamos pruebas de flujo/presión con reporte y plan de mejoras."],
              ["¿Entregan memoria de cálculo y planos?", "Sí, incluimos memoria, esquemas/isométricos y listado de materiales."],
              ["¿Realizan capacitaciones in-company?", "Sí, adaptadas al riesgo de la instalación y a operaciones del cliente."],
              ["¿Cobertura en Chile?", "Sí, proyectos a nivel nacional."]
            ].map(([q,a]) => (
              <div key={q} className="h-card">
                <h3 className="font-semibold">{q}</h3>
                <p className="mt-2 text-gray-600">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="section">
        <div className="container grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-semibold">Contacto</h2>
            <p className="mt-4 text-gray-600">Cuéntanos tu proyecto o solicita una evaluación.</p>
            <div className="mt-6 space-y-2 text-sm">
              <p><strong>Email:</strong> contacto@firecontrolconsultores.cl</p>
              <p><strong>Teléfono/WhatsApp:</strong> +56 9 0000 0000</p>
              <p><strong>Horario:</strong> Lun–Vie 9:00–18:00</p>
              <p><strong>Base:</strong> Santiago, Chile · Proyectos a nivel nacional</p>
            </div>
          </div>
          <form
            className="h-card"
            method="POST"
            action="https://formspree.io/f/your-id" /* Reemplazar con ID real */
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm">Nombre y empresa</label>
                <input name="nombre" required className="border rounded-xl px-3 py-2" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm">Email</label>
                <input name="email" type="email" required className="border rounded-xl px-3 py-2" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm">Teléfono</label>
                <input name="telefono" className="border rounded-xl px-3 py-2" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm">Ciudad/Región</label>
                <input name="ciudad" className="border rounded-xl px-3 py-2" />
              </div>
              <div className="md:col-span-2 flex flex-col gap-1">
                <label className="text-sm">Tipo de instalación</label>
                <select name="tipo" className="border rounded-xl px-3 py-2">
                  <option>Bodega</option>
                  <option>Planta</option>
                  <option>Edificio</option>
                  <option>Retail</option>
                  <option>Otro</option>
                </select>
              </div>
              <div className="md:col-span-2 flex flex-col gap-1">
                <label className="text-sm">Mensaje</label>
                <textarea name="mensaje" rows={4} className="border rounded-xl px-3 py-2" />
              </div>
              <div className="md:col-span-2 flex items-center gap-2">
                <input id="llamada" name="llamada" type="checkbox" className="h-4 w-4" />
                <label htmlFor="llamada" className="text-sm">Deseo recibir una llamada</label>
              </div>
            </div>
            <button className="btn mt-4" type="submit">Enviar</button>
            <p className="mt-2"><small className="muted">Al enviar aceptas nuestra política de privacidad.</small></p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-[var(--border)]">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/logo-mark.svg" alt="Fire Control Consultores" className="h-6 w-6" />
            <span className="text-sm text-gray-600">© {new Date().getFullYear()} Fire Control Consultores</span>
          </div>
          <div className="text-sm text-gray-500 flex gap-4">
            <a href="#" className="hover:underline">Política de Privacidad</a>
            <a href="#" className="hover:underline">Términos</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
