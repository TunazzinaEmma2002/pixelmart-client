"use client";
import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.div className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-indigo via-lime to-coral" style={{ scaleX }} aria-hidden />;
}
