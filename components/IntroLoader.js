"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const SQ = [
  { c: "#8b5cf6", x: -120, y: -90, r: -90 }, { c: "#c6f432", x: 130, y: -70, r: 120 },
  { c: "#ff6b4a", x: -100, y: 110, r: 180 }, { c: "#ffffff", x: 110, y: 100, r: -140 },
];

/** Full-screen intro: 4 pixels fly in and lock into the logo, the name types in, then a curtain lifts. Once per visit. */
export default function IntroLoader() {
  const [show, setShow] = useState(true); // shown on every full page load / refresh
  const [pct, setPct] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t0 = performance.now(), total = 2300;
    let raf;
    const tick = (t) => { const p = Math.min(100, ((t - t0) / total) * 100); setPct(Math.round(p)); if (p < 100) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    const done = setTimeout(() => { setShow(false); window.__pmIntroDone = true; document.body.style.overflow = ""; }, total + 300);
    return () => { cancelAnimationFrame(raf); clearTimeout(done); document.body.style.overflow = ""; };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" className="fixed inset-0 z-[100] grid place-items-center bg-solid text-white" initial={{ y: 0 }} exit={{ y: "-100%", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }} aria-hidden>
          <div className="pixel-grid absolute inset-0 opacity-[0.07]" />
          <div className="relative flex flex-col items-center">
            <div className="grid grid-cols-2 gap-1.5">
              {SQ.map((s, i) => (
                <motion.i key={i} className="block h-10 w-10 rounded-md" style={{ background: s.c }}
                  initial={{ x: s.x * 3, y: s.y * 3, rotate: s.r, opacity: 0, scale: 0.2 }}
                  animate={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.15 + i * 0.12 }} />
              ))}
            </div>
            <motion.h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl" initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.06, delayChildren: 0.9 } } }}>
              {"PixelMart".split("").map((ch, i) => (
                <motion.span key={i} className={`inline-block ${i >= 5 ? "text-lime" : ""}`} variants={{ h: { y: 24, opacity: 0 }, s: { y: 0, opacity: 1 } }}>{ch}</motion.span>
              ))}
            </motion.h1>
            <motion.p className="mt-2 text-sm text-white/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>Digital assets, pixel-perfect</motion.p>
            <div className="mt-8 h-1.5 w-56 overflow-hidden rounded-full bg-card/15"><div className="h-full rounded-full bg-lime" style={{ width: `${pct}%` }} /></div>
            <p className="mt-2 font-mono text-xs text-white/50">{pct}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
