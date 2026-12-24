"use client";

import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import ProjectCard from "./ProjectCard";

const LAN_HEALTH_URL = "https://192.168.1.94:8765/api/health";

export default function ProjectsGrid() {
  const [lanReady, setLanReady] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1800);

    fetch(LAN_HEALTH_URL, {
      mode: "cors",
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (data?.ok === true && data?.app === "descarga-studio") {
          setLanReady(true);
        }
      })
      .catch(() => {
        // Fuera de la LAN o sin certificado confiable: la card permanece oculta.
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const visible = lanReady ? projects : projects.filter((p) => !p.localOnly);

  return (
    <div
      className={cn(
        "grid gap-8 md:grid-cols-2",
        visible.length > 3 ? "xl:grid-cols-2" : "xl:grid-cols-3"
      )}
    >
      {visible.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
