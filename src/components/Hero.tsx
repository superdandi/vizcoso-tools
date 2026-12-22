export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 45%, rgba(255,0,255,0.16) 0%, transparent 55%), radial-gradient(circle at 80% 20%, rgba(0,255,255,0.10) 0%, transparent 45%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 vignette" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="mb-4 font-mono text-xs tracking-[0.35em] text-[#8888aa] sm:text-sm">
          VIZCOSO ENTERTAINMENT &bull; ESTUDIO AV / MUSICAL &bull; TALCA, CHILE
        </p>

        <h1 className="relative">
          <span
            data-text="VIZCOSO"
            className="glitch-text neon-title block text-6xl font-black tracking-wider sm:text-8xl md:text-9xl"
          >
            VIZCOSO
          </span>
          <span
            className="mt-2 block font-heading text-3xl font-semibold tracking-[0.35em] text-[#00ffff] sm:text-5xl md:text-6xl"
            style={{ textShadow: "0 0 12px rgba(0,255,255,0.6), 0 0 30px rgba(0,255,255,0.25)" }}
          >
            TOOLS
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl font-mono text-base uppercase tracking-[0.18em] text-[#e0e0e0] sm:text-lg">
          Herramientas para estudio musical,{" "}
          <span className="text-[#ff00ff]">nacidas en Vizcoso.</span>
        </p>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#b8b8cc] sm:text-base">
          Soy Dandi, detrás de Vizcoso. Desarrollé estas herramientas para resolver
          necesidades reales de mi propio estudio. Las comparto para que también le
          sirvan a músicos y productores.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#herramientas"
            className="card-cyber card-glow inline-flex items-center gap-2 rounded border border-[#ff00ff]/60 px-8 py-3 font-heading text-sm font-bold uppercase tracking-[0.15em] text-[#ff00ff] transition hover:text-white"
          >
            <span aria-hidden="true">▸</span> Ver herramientas
          </a>
          <a
            href="https://superdandi.github.io/vizcoso/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded border border-[#2a2a4a] bg-black/30 px-8 py-3 font-heading text-sm font-bold uppercase tracking-[0.15em] text-[#00ffff] backdrop-blur-sm transition hover:border-[#00ffff]/60 hover:shadow-[0_0_16px_rgba(0,255,255,0.25)]"
          >
            Conoce Vizcoso
          </a>
        </div>

        <p className="mt-10 font-mono text-xs tracking-[0.25em] text-[#8888aa]">
          HECHAS EN EL ESTUDIO <span className="text-[#ff00ff]">/</span> PARA EL ESTUDIO
        </p>
      </div>

      <a
        href="#herramientas"
        aria-label="Bajar a herramientas"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-[#ff00ff]"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </a>
    </section>
  );
}
