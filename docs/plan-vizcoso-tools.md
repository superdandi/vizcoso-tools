# Plan: Vizcoso Tools (hub / vitrina)

## Objetivo y enfoque

**Vizcoso** es un estudio AV/musical en Talca. Estas herramientas nacieron porque se necesitaban en el estudio y fueron desarrolladas por Dandi (detrás de Vizcoso). El hub las presenta con ese ángulo, no como "productos genéricos", sino como:

- **"Hechas en el estudio, para el estudio."** Herramientas reales, probadas en trabajo musical real.
- **Desde Vizcoso para la comunidad.** Lo que sirvió en el estudio puede servirle a más músicos/productores; abiertas y listas para usar.
- Tono: cercano, directo, breve (marketing) y en español. Sin humo técnico.

### Idea de hero (copy base)
- Título: `VIZCOSO TOOLS` (glitch/neón, misma firma visual).
- Bajada: "Herramientas para estudio musical, nacidas en Vizcoso."
- Párrafo corto: "Soy Dandi, detrás de Vizcoso (estudio AV/musical en Talca). Desarrollé estas herramientas para resolver necesidades reales de mi propio estudio. Las comparto para que también le sirvan a músicos y productores."
- CTA suave: scroll a "Herramientas" / links a cada app.

## Formato y stack

- **Proyecto**: `/home/dandi/Proyectos/vizcoso-tools` (repo nuevo `superdandi/vizcoso-tools`).
- **Stack**: Next.js 15 + React 19 + Tailwind 4, export estático (`output: "export"`), `basePath: "/vizcoso-tools"`, `images.unoptimized: true`.
- **Deploy**: GitHub Pages (igual que los otros). Repo en GitHub como `superdandi/vizcoso-tools`.

## Estructura

```
/home/dandi/Proyectos/vizcoso-tools/
  docs/plan-vizcoso-tools.md
  package.json / next.config.ts / tsconfig.json / postcss.config.mjs
  public/
    favicon.png
    previews/
      studio-suite.png
      vizcoso-rider.png
      oscilate.png
  src/
    app/
      layout.tsx
      globals.css
      page.tsx
    components/
      Hero.tsx
      Projects.tsx
      ProjectCard.tsx
      About.tsx
      Footer.tsx
      DigitalRain.tsx
      ProximityGlow.tsx
    data/
      projects.ts
```

## Dirección visual

- **Hub**: misma onda cyberpunk Vizcoso (paleta `#0a0a0f/#ff00ff/#00ffff/#ffaa00`, tipografías Rajdhani + Exo 2 + VT323, scanlines, glitch, `DigitalRain` + `ProximityGlow`, cards `card-cyber` con glow). Reutiliza el lenguaje/componentes ya probados en `vizcoso`.
- **Oscilate (look real)**: la card de Oscilate muestra una **captura real de su interfaz** (su estética propia, oscura/minimal de osciloscopio) como preview, y enlaza a su web real. El hub mantiene identidad Vizcoso pero Oscilate se ve como realmente es. Badge sutil y acento neutro/cyan en esa card.
- Sin iframes embebidos. Previews = imágenes estáticas en `public/previews/`.

## Secciones (single-page)

1. **Hero** (pantalla completa): marca + bajada + CTA. Glitch/neón, fondo con rain/glow.
2. **Herramientas** (núcleo): grilla de 3 cards grandes. Cada card: preview (imagen, look real), nombre + tagline, descripción breve (1-2 líneas), badges, botones **Abrir app** (demo) + **GitHub** (repo).
3. **Desde el estudio** (bloque corto): el porqué humano (estudio Vizcoso, necesidad real -> herramienta -> compartida).
4. **Footer**: Vizcoso Entertainment / links (web Vizcoso, Instagram, GitHub) + "hecho en Talca, Chile".

## Datos de los proyectos

Fuente única: `src/data/projects.ts`.

1. **Vizcoso Studio Suite** (`studio-suite`)
   - Tagline: "Tu navaja suiza en la sala."
   - Descripción: "Metrónomo, afinador, analizador, escalas y entrenamiento auditivo. Todo lo básico del estudio, en un solo lugar y listo en el navegador."
   - Demo: `https://superdandi.github.io/studio-suite/` · Repo: `https://github.com/superdandi/studio-suite`

2. **Vizcoso Rider** (`vizcoso-rider`)
   - Tagline: "El rider técnico de tu banda, sin pelear con un Word."
   - Descripción: "Arma el escenario, canales y backline y compártelo claro y profesional. Pensado para bandas y técnicos."
   - Demo: `https://superdandi.github.io/vizcoso-rider/` · Repo: `https://github.com/superdandi/vizcoso-rider`

3. **Oscilate** (`oscilate`)
   - Tagline: "Mira tu sonido en tiempo real."
   - Descripción: "Un osciloscopio web para ver la forma de onda y entender lo que estás escuchando. Ligero y directo."
   - Demo: `https://superdandi.github.io/oscilate/` · Repo: `https://github.com/superdandi/oscilate`
   - Preview: captura de su UI real (look propio).

## Detalles de implementación

- Reusar/adaptar `DigitalRain`, `ProximityGlow` y la base de `globals.css` de `vizcoso` (copiados al proyecto nuevo; no se modifican los proyectos originales).
- Metadata/OG en español, favicon con sello Vizcoso.
- Responsive (mobile-first), accesible (contraste, focus, links claros).
- Sin dependencias extra innecesarias.
- README con dev/build/deploy.
- Crear repo en GitHub `superdandi/vizcoso-tools` y dejar listo para pushear/publicar en Pages (basePath ya configurado).

## Fuera de alcance

- No se modifican `vizcoso`, `vizcoso-rider`, `studio-suite` ni `oscilate`.
- No se embeben las apps; el hub las enlaza.
- No se agrega backend/CMS (contenido estático en `projects.ts`).

## Suposiciones

- URL demo Studio Suite: `https://superdandi.github.io/studio-suite/` y Rider: `https://superdandi.github.io/vizcoso-rider/` (consistente con sus `basePath`).
- Las previews serán capturas reales tomadas al momento de implementar.
- Display name "Vizcoso Studio Suite" para unificar marca.
