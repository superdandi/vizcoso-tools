export default function Ethics() {
  return (
    <section id="etica" className="relative px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="card-cyber card-glow relative overflow-hidden rounded p-8 sm:p-12">
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#00ffff]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#ffaa00]/10 blur-3xl" />

          <p className="mb-3 font-mono text-xs tracking-[0.35em] text-[#00ffff]">
            // ÉTICA DEL COPYLEFT
          </p>
          <h2 className="font-heading text-3xl font-bold uppercase tracking-wider text-white sm:text-4xl">
            Código libre,{" "}
            <span className="text-[#00ffff]" style={{ textShadow: "0 0 14px rgba(0,255,255,0.4)" }}>
              música respetada
            </span>
          </h2>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div className="space-y-4 text-base leading-relaxed text-[#d4d4e4]">
              <p>
                <span className="text-[#e8e8f0]">Estas herramientas son de código abierto.</span>{" "}
                Las comparto para que cualquier músico o productor pueda usarlas, estudiarlas y
                adaptarlas a su propio trabajo.
              </p>
              <p>
                Son{" "}
                <span className="text-[#ff00ff] font-semibold">copyleft (GPL-3.0)</span>: si
                alguien las toma y construye algo sobre ellas, esa obra también debe seguir siendo
                libre. El conocimiento que nace en el estudio vuelve al estudio.
              </p>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#d4d4e4]">
              <p>
                <span className="text-[#e8e8f0]">La música es otra cosa.</span> La obra de
                quienes crean pertenece a sus autores. Herramientas como Descarga Studio existen
                para el uso personal y el trabajo de producción, no para desconocer a los artistas.
              </p>
              <p>
                Respetar a quien hace la música —apoyar su trabajo, comprar su disco, ir a sus
                shows— también es parte de la ética del taller.
              </p>
              <p className="font-heading text-lg font-semibold tracking-wide text-[#ffaa00]">
                Usa, aprende, comparte — y apoya a quien hace la música.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-[#2a2a4a] pt-5">
            <p className="font-mono text-xs tracking-[0.12em] text-[#b0b0c4]">
              Licencia del código:{" "}
              <a
                href="https://www.gnu.org/licenses/gpl-3.0.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00ffff] underline decoration-[#00ffff]/40 underline-offset-4 transition hover:text-white"
              >
                GPL-3.0-or-later
              </a>{" "}
              · libre de usar, estudiar, modificar y compartir.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
