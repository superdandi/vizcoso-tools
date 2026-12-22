export default function About() {
  return (
    <section id="desde-el-estudio" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="card-cyber card-glow relative overflow-hidden rounded p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#ff00ff]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#00ffff]/10 blur-3xl" />

          <p className="mb-3 font-mono text-xs tracking-[0.35em] text-[#ffaa00]">
            // DESDE EL ESTUDIO
          </p>
          <h2 className="font-heading text-3xl font-bold uppercase tracking-wider text-white sm:text-4xl">
            Nacidas de una necesidad real
          </h2>

          <div className="mt-6 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div className="space-y-4 text-base leading-relaxed text-[#b8b8cc]">
              <p>
                <span className="text-[#e8e8f0]">Vizcoso</span> es un estudio
                audiovisual y musical en Talca, Chile. En el día a día del estudio
                aparecen problemas concretos: afinar a la rápida, armar un rider sin
                pelear con un Word, entender una señal, marcar un tempo.
              </p>
              <p>
                En vez de buscar soluciones a medias, las desarrollé.{" "}
                <span className="text-[#00ffff]">
                  Estas herramientas son las que yo mismo uso en mis sesiones.
                </span>{" "}
                Y como sé que a más de algún músico o productor le pueden servir, las
                dejo acá, abiertas y listas para usar.
              </p>
              <p className="font-heading text-lg font-semibold tracking-wide text-[#ff00ff]">
                De un estudio real, para quien haga música.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:items-end">
              <a
                href="https://superdandi.github.io/vizcoso/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#ff00ff]/60 px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#ff00ff] transition hover:bg-[#ff00ff]/10 hover:text-white"
              >
                Ir a Vizcoso <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://instagram.com/vizcosoentertainment"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#2a2a4a] px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#c8c8d8] transition hover:border-[#00ffff]/60 hover:text-[#00ffff]"
              >
                @vizcosoentertainment
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
