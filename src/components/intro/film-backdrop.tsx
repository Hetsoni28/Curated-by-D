"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";

/*
 * The cinematic background behind "The Cut":
 * - canvas: drifting out-of-focus bokeh, dust specks, the odd scratch, projector flicker
 * - on every cut: a light leak from a different corner and an anamorphic flare
 * - widescreen 2.39:1 letterbox bars (desktop)
 */

type Orb = { x: number; y: number; r: number; a: number; vx: number; vy: number; hue: string; depth: number };

const HUES = ["255, 201, 0", "255, 168, 82", "255, 236, 200"];

function seeded(n: number) {
  let s = n;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function FilmCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rand = seeded(7);

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const orbs: Orb[] = Array.from({ length: 22 }, () => {
      const depth = rand();
      return {
        x: rand(),
        y: 0.15 + rand() * 0.7,
        r: 18 + depth * 120,
        a: 0.035 + (1 - depth) * 0.11,
        vx: (rand() - 0.5) * 0.00006 * (0.4 + depth),
        vy: (rand() - 0.5) * 0.00003,
        hue: HUES[Math.floor(rand() * HUES.length)],
        depth,
      };
    });

    let raf = 0;
    let last = performance.now();
    let scratch = { x: 0, life: 0 };

    const draw = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      ctx.clearRect(0, 0, w, h);

      // Projector flicker: the whole frame breathes slightly.
      ctx.globalAlpha = still ? 1 : 0.9 + Math.random() * 0.1;

      // Bokeh, far to near.
      ctx.globalCompositeOperation = "lighter";
      for (const o of orbs) {
        if (!still) {
          o.x += o.vx * dt;
          o.y += o.vy * dt;
          if (o.x < -0.15) o.x = 1.15;
          if (o.x > 1.15) o.x = -0.15;
          if (o.y < 0.05 || o.y > 0.95) o.vy *= -1;
        }
        const x = o.x * w;
        const y = o.y * h;
        // Smaller, sparser bokeh on narrow screens.
        const r = o.r * (w < 700 ? 0.55 : 1);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${o.hue}, ${o.a})`);
        g.addColorStop(0.62, `rgba(${o.hue}, ${o.a * 0.75})`);
        g.addColorStop(0.8, `rgba(${o.hue}, ${o.a * 0.95})`); // bright rim, like real lens bokeh
        g.addColorStop(1, `rgba(${o.hue}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      if (!still) {
        // Dust specks.
        ctx.fillStyle = "rgba(245, 243, 239, 0.5)";
        for (let i = 0; i < 6; i++) {
          if (Math.random() < 0.55) continue;
          const s = Math.random() * 1.8 + 0.4;
          ctx.fillRect(Math.random() * w, Math.random() * h, s, s);
        }
        // The odd vertical scratch.
        if (scratch.life <= 0 && Math.random() < 0.012) scratch = { x: Math.random() * w, life: 3 + Math.random() * 5 };
        if (scratch.life > 0) {
          ctx.fillStyle = "rgba(245, 243, 239, 0.07)";
          ctx.fillRect(scratch.x, 0, 1, h);
          scratch.x += (Math.random() - 0.5) * 2;
          scratch.life -= 1;
        }
        raf = requestAnimationFrame(draw);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}

const LEAKS = [
  "radial-gradient(60% 70% at 0% 0%, rgb(255 140 50 / 0.55), rgb(255 201 0 / 0.18) 45%, transparent 75%)",
  "radial-gradient(60% 70% at 100% 100%, rgb(255 170 60 / 0.5), rgb(255 201 0 / 0.16) 45%, transparent 75%)",
  "radial-gradient(55% 75% at 100% 0%, rgb(255 120 40 / 0.45), rgb(255 201 0 / 0.15) 45%, transparent 75%)",
  "radial-gradient(60% 70% at 0% 100%, rgb(255 190 80 / 0.5), rgb(255 201 0 / 0.16) 45%, transparent 75%)",
];

export function FilmBackdrop({ cut, flash }: { cut: number; flash: string | number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <FilmCanvas />

      {/* Light leak + anamorphic flare on every cut */}
      <AnimatePresence>
        {cut >= 0 && (
          <motion.div
            key={`leak-${flash}`}
            className="absolute inset-0 mix-blend-screen"
            style={{ background: LEAKS[(typeof flash === "number" ? flash : 3) % LEAKS.length] }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.15] }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            transition={{ duration: 0.9, times: [0, 0.15, 1] }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {cut >= 0 && (
          <motion.div
            key={`flare-${flash}`}
            className="absolute top-1/2 left-1/2 h-[3px] w-[80vw] -translate-x-1/2 -translate-y-1/2 blur-[1.5px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgb(255 201 0 / 0.0) 10%, rgb(255 214 120 / 0.9) 50%, rgb(255 201 0 / 0) 90%, transparent)",
              boxShadow: "0 0 24px 4px rgb(255 190 60 / 0.35)",
            }}
            initial={{ opacity: 0, scaleX: 0.2 }}
            animate={{ opacity: [0, 0.9, 0], scaleX: [0.2, 1.1, 1.3] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, times: [0, 0.2, 1], ease: "easeOut" }}
          />
        )}
      </AnimatePresence>

      {/* Lens vignette */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(110% 80% at 50% 50%, transparent 40%, rgb(0 0 0 / 0.7) 100%)" }}
      />
    </div>
  );
}

/** Widescreen 2.39:1 bars (desktop/landscape only), drawn in as the intro starts. */
export function Letterbox() {
  const bar = "absolute inset-x-0 hidden h-[max(0px,calc((100svh-100vw/2.39)/2))] bg-midnight md:block";
  return (
    <>
      <motion.div
        aria-hidden
        className={`${bar} top-0 origin-top border-b border-ivory/6`}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        aria-hidden
        className={`${bar} bottom-0 origin-bottom border-t border-ivory/6`}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      />
    </>
  );
}
