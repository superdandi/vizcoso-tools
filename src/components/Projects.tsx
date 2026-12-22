import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="herramientas" className="relative px-4 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,0,255,0.08),transparent_55%)]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-mono text-xs tracking-[0.35em] text-[#00ffff]">
            // HERRAMIENTAS
          </p>
          <h2 className="font-heading text-4xl font-bold uppercase tracking-wider text-white sm:text-5xl">
            Hechas en el estudio,{" "}
            <span className="text-[#ff00ff]" style={{ textShadow: "0 0 14px rgba(255,0,255,0.45)" }}>
              para el estudio
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#a8a8be]">
            Las construí para resolver problemas reales de sesiones, ensayos y
            producción. Son gratis, andan en el navegador y están listas para usarse.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <p className="mt-10 text-center font-mono text-xs tracking-[0.2em] text-[#666680]">
          Más herramientas en camino &mdash; lo que nazca en el estudio, llega acá.
        </p>
      </div>
    </section>
  );
}
