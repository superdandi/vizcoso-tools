# Vizcoso Tools

Hub / vitrina de herramientas para estudio musical, nacidas en **Vizcoso** (estudio AV/musical en Talca, Chile).

**Web:** https://superdandi.github.io/vizcoso-tools/

## Qué es

Una página estática que reúne las herramientas web desarrolladas en Vizcoso para resolver necesidades reales del estudio, compartidas para músicos y productores.

## Herramientas

- **Vizcoso Studio Suite** — metrónomo, afinador, analizador, escalas y entrenamiento auditivo.  
  Demo: https://superdandi.github.io/studio-suite/ · Repo: https://github.com/superdandi/studio-suite
- **Vizcoso Rider** — generador de rider técnico para bandas y técnicos.  
  Demo: https://superdandi.github.io/vizcoso-rider/ · Repo: https://github.com/superdandi/vizcoso-rider
- **Oscilate** — osciloscopio web para visualizar audio en tiempo real.  
  Demo: https://superdandi.github.io/oscilate/ · Repo: https://github.com/superdandi/oscilate
- **Descarga Studio** — audio MP3 320k (YouTube/Spotify) y video (YouTube) para el estudio.  
  Repo: https://github.com/superdandi/descarga-studio  
  *Solo LAN:* la tarjeta aparece únicamente cuando el visitante puede alcanzar
  `https://192.168.1.94:8765/api/health` (ver `RED.md` en descarga-studio para instalar la CA
  local y reservar la IP). Desde fuera de la red no se muestra.

## Stack

- Next.js 15 (export estático) + React 19 + Tailwind CSS 4
- Tipografías: Rajdhani, Exo 2, VT323

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # genera /out (export estático)
```

## Agregar una herramienta

Editar `src/data/projects.ts` y agregar la entrada (nombre, tagline, descripción, links, preview en `public/previews/`).

## Deploy

Export estático configurado con `basePath: "/vizcoso-tools"` para GitHub Pages.

---
Hecho en el estudio · Vizcoso Entertainment — Talca, Chile
