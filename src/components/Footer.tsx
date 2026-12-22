const links = [
  { label: "Vizcoso", href: "https://superdandi.github.io/vizcoso/" },
  { label: "Instagram", href: "https://instagram.com/vizcosoentertainment" },
  { label: "GitHub", href: "https://github.com/superdandi" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[#2a2a4a] px-4 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-heading text-2xl font-bold tracking-[0.2em] text-[#ff00ff]" style={{ textShadow: "0 0 10px rgba(255,0,255,0.4)" }}>
            VIZCOSO <span className="text-[#00ffff]" style={{ textShadow: "0 0 10px rgba(0,255,255,0.4)" }}>TOOLS</span>
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.2em] text-[#8888aa]">
            Herramientas para estudio musical &bull; Talca, Chile
          </p>
        </div>

        <nav aria-label="Enlaces" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading text-sm uppercase tracking-[0.15em] text-[#a8a8be] transition hover:text-[#00ffff]"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-[#1a1a2e] pt-6 text-center">
        <p className="font-mono text-xs tracking-[0.15em] text-[#666680]">
          Hecho en el estudio <span className="text-[#ff00ff]">♥</span> Vizcoso Entertainment &mdash; Talca, Chile
        </p>
      </div>
    </footer>
  );
}
