"use client";

import { useEffect, useRef } from "react";

const WORD = "VIZCOSO";

export default function DigitalRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let drops: number[] = [];
    let charIndices: number[] = [];
    const fontSize = 16;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const columns = Math.floor(width / fontSize);
      const newDrops: number[] = [];
      const newCharIndices: number[] = [];
      for (let i = 0; i < columns; i++) {
        newDrops[i] = drops[i] ?? Math.random() * -100;
        newCharIndices[i] = charIndices[i] ?? Math.floor(Math.random() * WORD.length);
      }
      drops = newDrops;
      charIndices = newCharIndices;
    };

    const draw = () => {
      ctx.fillStyle = "rgba(10, 10, 15, 0.05)";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px VT323, monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = WORD[charIndices[i] % WORD.length];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillStyle = "rgba(255, 0, 255, 0.15)";
        ctx.fillText(char, x, y);

        if (drops[i] > 0) {
          const prevChar = WORD[(charIndices[i] - 1 + WORD.length) % WORD.length];
          ctx.fillStyle = "rgba(255, 0, 255, 0.06)";
          ctx.fillText(prevChar, x, y - fontSize);
        }

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
        charIndices[i] = (charIndices[i] + 1) % WORD.length;
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
      style={{ opacity: 0.6 }}
    />
  );
}
