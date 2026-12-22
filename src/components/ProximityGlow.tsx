"use client";

import { useEffect, useRef } from "react";

const MAGENTA = { r: 255, g: 0, b: 255 };
const GLOW_RADIUS = 150;

export default function ProximityGlow() {
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const cards = document.querySelectorAll<HTMLElement>(".card-glow");
        cards.forEach((card) => {
          const rect = card.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.sqrt((e.clientX - cx) ** 2 + (e.clientY - cy) ** 2);

          if (dist < GLOW_RADIUS) {
            const t = 1 - dist / GLOW_RADIUS;
            const alpha = t * 0.35;
            const spread = Math.round(t * 20);
            card.style.boxShadow = `0 0 ${spread}px ${Math.round(spread * 0.5)}px rgba(${MAGENTA.r}, ${MAGENTA.g}, ${MAGENTA.b}, ${alpha.toFixed(2)}), inset 0 0 ${Math.round(spread * 0.3)}px rgba(${MAGENTA.r}, ${MAGENTA.g}, ${MAGENTA.b}, ${(alpha * 0.3).toFixed(2)})`;
            card.style.borderColor = `rgba(${MAGENTA.r}, ${MAGENTA.g}, ${MAGENTA.b}, ${(0.15 + t * 0.5).toFixed(2)})`;
          } else {
            card.style.boxShadow = "";
            card.style.borderColor = "";
          }
        });
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return null;
}
