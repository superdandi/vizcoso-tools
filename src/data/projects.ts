export type Project = {
  name: string;
  slug: string;
  version: string;
  tagline: string;
  description: string;
  demoUrl: string;
  repoUrl: string;
  preview: string;
  previewAlt: string;
  tags: string[];
  accent: "magenta" | "cyan" | "amber";
  localOnly?: boolean;
  note?: string;
};

export const projects: Project[] = [
  {
    name: "Vizcoso Studio Suite",
    slug: "studio-suite",
    version: "v0.1.0",
    tagline: "Tu navaja suiza en la sala.",
    description:
      "Metrónomo, afinador, analizador, escalas y entrenamiento auditivo. Todo lo básico del estudio, en un solo lugar y listo en el navegador.",
    demoUrl: "https://superdandi.github.io/studio-suite/",
    repoUrl: "https://github.com/superdandi/studio-suite",
    preview: "/vizcoso-tools/previews/studio-suite.png",
    previewAlt: "Captura de Vizcoso Studio Suite mostrando sus herramientas",
    tags: ["Audio", "Web app", "Gratis"],
    accent: "magenta",
  },
  {
    name: "Vizcoso Rider",
    slug: "vizcoso-rider",
    version: "v1.0.0",
    tagline: "El rider técnico de tu banda, sin pelear con un Word.",
    description:
      "Arma el escenario, canales y backline y compártelo claro y profesional. Pensado para bandas y técnicos que quieren llegar al show con todo ordenado.",
    demoUrl: "https://superdandi.github.io/vizcoso-rider/",
    repoUrl: "https://github.com/superdandi/vizcoso-rider",
    preview: "/vizcoso-tools/previews/vizcoso-rider.png",
    previewAlt: "Captura de Vizcoso Rider con el generador de rider técnico",
    tags: ["Producción", "Web app", "Gratis"],
    accent: "cyan",
  },
  {
    name: "Oscilate",
    slug: "oscilate",
    version: "v0.1.0",
    tagline: "Mira tu sonido en tiempo real.",
    description:
      "Un osciloscopio web para ver la forma de onda y entender lo que estás escuchando. Ligero, directo y listo para usar en el navegador.",
    demoUrl: "https://superdandi.github.io/oscilate/",
    repoUrl: "https://github.com/superdandi/oscilate",
    preview: "/vizcoso-tools/previews/oscilate.png",
    previewAlt: "Captura de Oscilate mostrando el osciloscopio en acción",
    tags: ["Osciloscopio", "Web app", "Gratis"],
    accent: "amber",
  },
  {
    name: "Descarga Studio",
    slug: "descarga-studio",
    version: "v0.1",
    tagline: "Audio del estudio, sin anuncios ni vueltas.",
    description:
      "Baja audio en MP3 320 kbps desde YouTube o Spotify, o video de YouTube con la calidad que elijas. Con metadata, carátula y varios enlaces a la vez, directo a tu carpeta.",
    demoUrl: "https://localhost:8765/",
    repoUrl: "https://github.com/superdandi/descarga-studio",
    preview: "/vizcoso-tools/previews/descarga-studio.png",
    previewAlt: "Captura de Descarga Studio con su interfaz cyberpunk",
    tags: ["Descarga", "Audio", "Local/LAN"],
    accent: "magenta",
    localOnly: true,
    note: "Herramienta local del estudio (LAN). No es un servicio público · uso personal/estudio.",
  },
];
