"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const COLORS = ["#5b4bff", "#c6f432", "#ff6b4a", "#a78bfa"];

/** Every click throws a small burst of colourful pixels. Pure decoration, never blocks clicks. */
export default function ClickBurst() {
  const [bursts, setBursts] = useState([]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onClick = (e) => {
      const id = Date.now() + Math.random();
      const items = Array.from({ length: 9 }).map((_, i) => { const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.5, d = 28 + Math.random() * 36; return { i, dx: Math.cos(a) * d, dy: Math.sin(a) * d, c: COLORS[i % 4], s: 5 + Math.random() * 6 }; });
      setBursts((b) => [...b.slice(-6), { id, x: e.clientX, y: e.clientY, items }]);
      setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 700);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden>
      <AnimatePresence>
        {bursts.map((b) => b.items.map((p) => (
          <motion.i key={`${b.id}-${p.i}`} className="absolute block rounded-[2px] border border-edge/60" style={{ left: b.x, top: b.y, width: p.s, height: p.s, background: p.c }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }} animate={{ x: p.dx, y: p.dy, opacity: 0, scale: 0.3, rotate: 180 }} transition={{ duration: 0.6, ease: "easeOut" }} />
        )))}
      </AnimatePresence>
    </div>
  );
}
