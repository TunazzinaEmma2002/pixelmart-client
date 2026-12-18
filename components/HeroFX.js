"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

const Star = ({ size = 18, color = "#c6f432" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden><path d="M12 0 L14.2 9.8 L24 12 L14.2 14.2 L12 24 L9.8 14.2 L0 12 L9.8 9.8 Z" /></svg>
);
const STARS = [
  [8, 14, 16, "#c6f432", 0], [22, 70, 12, "#ffffff", 0.8], [46, 8, 20, "#8b5cf6", 1.4], [60, 82, 14, "#ff6b8a", 0.4], [74, 20, 18, "#ffffff", 1.1],
  [88, 62, 22, "#c6f432", 0.2], [93, 12, 12, "#ff6b8a", 1.7], [35, 90, 16, "#ffffff", 0.6], [15, 40, 10, "#8b5cf6", 1.9], [68, 50, 12, "#ffffff", 1.3],
];

/** Anime-style hero background: spinning speed lines, twinkling stars, vertical katakana, comic burst sticker and mouse parallax. */
export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="speed-lines absolute left-[62%] top-1/2 h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 opacity-70" />
      <div className="absolute left-[62%] top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.55),transparent_65%)] blur-2xl" />
      {STARS.map(([x, y, s, c, d], i) => (
        <span key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%`, animation: `twinkle ${2.2 + (i % 4) * 0.5}s ease-in-out ${d}s infinite` }}><Star size={s} color={c} /></span>
      ))}
      <div className="absolute right-3 top-6 hidden select-none font-display text-5xl font-extrabold leading-none text-white/[0.06] md:block" style={{ writingMode: "vertical-rl" }}>ピクセルマート</div>
      <div className="absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-[#0a0614] to-transparent" />
    </div>
  );
}

/** Floating cards that follow the mouse a little (parallax). */
export function ParallaxStage({ children }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 }), sy = useSpring(my, { stiffness: 80, damping: 18 });
  const x = useTransform(sx, [-1, 1], [-18, 18]), y = useTransform(sy, [-1, 1], [-12, 12]);
  const rx = useTransform(sy, [-1, 1], [6, -6]), ry = useTransform(sx, [-1, 1], [-8, 8]);
  useEffect(() => {
    const move = (e) => { mx.set((e.clientX / window.innerWidth) * 2 - 1); my.set((e.clientY / window.innerHeight) * 2 - 1); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);
  return <motion.div style={{ x, y, rotateX: rx, rotateY: ry, transformPerspective: 900 }} className="relative h-full w-full">{children}</motion.div>;
}

export function BurstSticker({ children, className = "" }) {
  return (
    <motion.div className={`burst absolute grid place-items-center bg-lime text-center font-display font-extrabold uppercase leading-tight text-black ${className}`} initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: -12 }} transition={{ delay: 3.4, type: "spring", stiffness: 220, damping: 10 }}>
      <motion.span animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}>{children}</motion.span>
    </motion.div>
  );
}
