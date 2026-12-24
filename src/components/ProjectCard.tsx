import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const accentStyles = {
  magenta: {
    badge: "border-[#ff00ff]/50 text-[#ff00ff] bg-[#ff00ff]/10",
    name: "text-[#ff00ff]",
    nameGlow: "0 0 10px rgba(255,0,255,0.45)",
    button: "border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff]/15 hover:text-white hover:shadow-[0_0_16px_rgba(255,0,255,0.35)]",
    card: "",
    topLine: "from-transparent via-[#ff00ff] to-transparent",
  },
  cyan: {
    badge: "border-[#00ffff]/50 text-[#00ffff] bg-[#00ffff]/10",
    name: "text-[#00ffff]",
    nameGlow: "0 0 10px rgba(0,255,255,0.45)",
    button: "border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff]/10 hover:text-white hover:shadow-[0_0_16px_rgba(0,255,255,0.35)]",
    card: "card-cyber-cyan",
    topLine: "from-transparent via-[#00ffff] to-transparent",
  },
  amber: {
    badge: "border-[#ffaa00]/50 text-[#ffaa00] bg-[#ffaa00]/10",
    name: "text-[#ffaa00]",
    nameGlow: "0 0 10px rgba(255,170,0,0.45)",
    button: "border-[#ffaa00] text-[#ffaa00] hover:bg-[#ffaa00]/10 hover:text-white hover:shadow-[0_0_16px_rgba(255,170,0,0.35)]",
    card: "card-cyber-amber",
    topLine: "from-transparent via-[#ffaa00] to-transparent",
  },
} as const;

export default function ProjectCard({ project }: { project: Project }) {
  const a = accentStyles[project.accent];

  return (
    <article
      className={cn(
        "card-cyber card-glow group relative flex h-full flex-col overflow-hidden rounded",
        a.card
      )}
    >
      <div className={cn("absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-70", a.topLine)} />

      <a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block overflow-hidden border-b border-[#2a2a4a]"
        aria-label={`Abrir ${project.name}`}
      >
        <div className="aspect-[16/10] overflow-hidden bg-[#050508]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.preview}
            alt={project.previewAlt}
            loading="lazy"
            className="h-full w-full object-cover object-top opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-60" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
        <span className="absolute bottom-3 right-3 rounded border border-[#2a2a4a] bg-black/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#cfcfe0] backdrop-blur-sm">
          Vista real
        </span>
      </a>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em]",
                a.badge
              )}
            >
              {tag}
            </span>
          ))}
        </div>

        <h3
          className={cn("font-heading text-2xl font-bold uppercase tracking-wide sm:text-3xl", a.name)}
          style={{ textShadow: a.nameGlow }}
        >
          {project.name}
          <span className="ml-2 align-middle font-mono text-[11px] font-normal tracking-[0.08em] text-[#b8b8cc] sm:text-xs">
            {project.version}
          </span>
        </h3>
        <p className="mt-1 font-heading text-base font-medium text-[#e8e8f0]">
          {project.tagline}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#a8a8be]">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-2 rounded border px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.14em] transition",
              a.button
            )}
          >
            <span aria-hidden="true">↗</span> {project.localOnly ? "Abrir (local)" : "Abrir app"}
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded border border-[#2a2a4a] px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#d4d4e4] transition hover:border-[#8888aa] hover:text-white"
          >
            <GitHubIcon />
            GitHub
          </a>
        </div>
        {project.note ? (
          <p className="mt-4 font-mono text-[11px] leading-relaxed tracking-[0.04em] text-[#b0b0c4]">
            {project.note}
          </p>
        ) : null}
      </div>
    </article>
  );
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}
