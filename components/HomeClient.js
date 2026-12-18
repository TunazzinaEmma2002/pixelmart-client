"use client";
import Link from "next/link";
import { motion, animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ShieldCheck, Download, Sparkles, BadgeCheck, Layers, Palette, Type, BookOpen, FileText, Presentation, Star, Quote } from "lucide-react";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import AiRecommend from "./AiRecommend";
import { HeroBackdrop, ParallaxStage, BurstSticker } from "./HeroFX";
import { Reveal, Stars } from "./ui";
import { money } from "@/lib/utils";

const floaters = [
  { Icon: Layers, label: "UI Kit", c: "bg-solid text-white", pos: "left-0 top-6 rotate-[-6deg]" },
  { Icon: Type, label: "Fonts", c: "bg-lime", pos: "right-2 top-0 rotate-[5deg]" },
  { Icon: BookOpen, label: "E-books", c: "bg-coral text-white", pos: "left-10 bottom-4 rotate-[4deg]" },
  { Icon: Presentation, label: "Slides", c: "bg-card", pos: "right-0 bottom-10 rotate-[-4deg]" },
  { Icon: Palette, label: "Icons", c: "bg-indigo-soft", pos: "left-[38%] top-[38%] rotate-[-2deg]" },
];

function Counter({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => { if (!inView) return; const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) }); return () => c.stop(); }, [inView, to]);
  return <span ref={ref}>{n.toLocaleString()}</span>;
}

export function Marquee({ items }) {
  const list = [...items, ...items];
  return (
    <div className="overflow-hidden border-y-[1.5px] border-edge bg-lime py-3" aria-hidden>
      <motion.div className="flex w-max gap-10 whitespace-nowrap font-display text-lg font-extrabold uppercase" animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 28, ease: "linear" }}>
        {list.map((t, i) => <span key={i} className="flex items-center gap-10">{t}<i className="inline-block h-3 w-3 rotate-45 bg-black" /></span>)}
      </motion.div>
    </div>
  );
}

export function Hero({ stats }) {
  // first visit: wait for the intro curtain; later visits: start straight away
  const [base, setBase] = useState(null);
  useEffect(() => { setBase(window.__pmIntroDone ? 0.1 : 2.6); }, []);
  const go = base !== null;
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pixel-grid absolute inset-0 opacity-40" aria-hidden />
      <HeroBackdrop />
      <div className="container-x relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="chip bg-lime border-edge"><Sparkles size={12} /> New drops every week</motion.span>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            {["Digital", "assets,"].map((w, i) => <motion.span key={w} className="mr-3 inline-block" initial={{ opacity: 0, y: 30, rotate: 4 }} animate={go ? { opacity: 1, y: 0, rotate: 0 } : {}} transition={{ delay: (base || 0) + i * 0.1, type: "spring", stiffness: 140, damping: 14 }}>{w}</motion.span>)}
            <motion.span className="text-shimmer glitch relative mr-3 inline-block" initial={{ opacity: 0, scale: 0.7 }} animate={go ? { opacity: 1, scale: 1 } : {}} transition={{ delay: (base || 0) + 0.25, type: "spring", stiffness: 200, damping: 12 }}>pixel-perfect<motion.span className="absolute -bottom-1 left-0 -z-10 h-2 bg-lime/80" initial={{ width: 0 }} animate={go ? { width: "100%" } : {}} transition={{ delay: (base || 0) + 0.6, duration: 0.5 }} /></motion.span>
            {["and", "ready", "to", "download."].map((w, i) => <motion.span key={w} className="mr-3 inline-block" initial={{ opacity: 0, y: 30 }} animate={go ? { opacity: 1, y: 0 } : {}} transition={{ delay: (base || 0) + 0.4 + i * 0.08, type: "spring", stiffness: 140, damping: 14 }}>{w}</motion.span>)}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-4 max-w-lg text-muted">UI kits, fonts, e-books, templates and more from independent creators. Pay securely, download instantly.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-6 max-w-xl"><SearchBar size="lg" /></motion.div>
          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            {[["products", "Products"], ["sellers", "Creators"], ["downloads", "Downloads"]].map(([k, l]) => (
              <div key={k}><p className="font-display text-2xl font-extrabold"><Counter to={stats?.[k] ?? 0} />+</p><p className="text-muted">{l}</p></div>
            ))}
          </div>
        </div>
        <div className="relative mx-auto hidden h-[400px] w-full max-w-md sm:block" aria-hidden>
          <BurstSticker className="-right-4 -top-8 z-10 h-28 w-28 text-sm">New<br />drops!</BurstSticker>
          <ParallaxStage>
          {floaters.map(({ Icon, label, c, pos }, i) => (
            <motion.div key={label} className={`absolute ${pos} ${c} flex w-40 flex-col gap-2 rounded-2xl border-[1.5px] border-edge p-4 shadow-pixel`} animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 + i * 0.6, ease: "easeInOut" }}>
              <Icon size={26} /><span className="font-display font-bold">{label}</span><span className="h-2 w-2/3 rounded bg-current opacity-20" /><span className="h-2 w-1/2 rounded bg-current opacity-20" />
            </motion.div>
          ))}
          </ParallaxStage>
        </div>
      </div>
    </section>
  );
}

export const Grid = ({ items }) => <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{items.map((p) => <Reveal key={p._id}><ProductCard p={p} /></Reveal>)}</div>;

export function Head({ title, text, href, cta = "View all" }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div><h2 className="text-2xl font-extrabold sm:text-3xl">{title}</h2>{text && <p className="mt-1 text-sm text-muted">{text}</p>}</div>
      {href && <Link href={href} className="btn btn-ghost btn-sm shrink-0">{cta} <ArrowRight size={14} /></Link>}
    </div>
  );
}

export function Creators({ creators }) {
  if (!creators?.length) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {creators.map((c) => (
        <Reveal key={c._id}>
          <Link href={`/creator/${c._id}`} className="card flex items-center gap-4 p-4 transition hover:-translate-y-1 hover:shadow-pixel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.image || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(c.name)}`} alt="" className="h-14 w-14 rounded-2xl border border-edge object-cover" />
            <div className="min-w-0"><p className="truncate font-display font-bold">{c.storeName}</p><p className="truncate text-xs text-muted">{c.name}</p><p className="mt-1 text-xs"><b>{c.productCount}</b> products · <b>{c.totalSales || 0}</b> sales</p></div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function Why() {
  const items = [[ShieldCheck, "Secure payments", "Every payment is verified with SSLCommerz before your file unlocks."], [Download, "Instant private downloads", "Files are private. Only the buyer who paid can download them."], [BadgeCheck, "Reviewed by admins", "Each product is checked before it goes live."], [Sparkles, "AI recommendations", "Tell us what you are building and get the right assets."]];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([I, t, d], i) => (
        <Reveal key={t} delay={i * 0.07}><div className="card h-full p-5"><span className="grid h-11 w-11 place-items-center rounded-xl border-[1.5px] border-edge bg-lime shadow-pixel-sm"><I size={20} /></span><h3 className="mt-4 font-display text-lg font-bold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></div></Reveal>
      ))}
    </div>
  );
}

export function Reviews({ reviews }) {
  if (!reviews?.length) return null;
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {reviews.slice(0, 4).map((r) => (
        <Reveal key={r._id}><div className="card flex h-full flex-col p-5"><Quote className="text-indigo" size={22} /><p className="mt-2 flex-1 text-sm">{r.comment}</p><Stars value={r.rating} /><div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={r.buyerImage || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(r.buyerName)}`} alt="" className="h-8 w-8 rounded-full object-cover" /><div className="min-w-0"><p className="truncate text-sm font-bold">{r.buyerName}</p><p className="truncate text-xs text-muted">on {r.productName}</p></div></div></div></Reveal>
      ))}
    </div>
  );
}

export function Categories({ cats }) {
  const icons = [Layers, Palette, Type, BookOpen, FileText, Presentation, Star, Sparkles];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {cats.map((c, i) => { const I = icons[i % icons.length]; return (
        <Reveal key={c._id} delay={i * 0.03}><Link href={`/explore?category=${c.slug}`} className="card group flex items-center gap-3 p-4 transition hover:border-edge hover:bg-indigo-soft"><I className="text-indigo transition group-hover:rotate-12" size={20} /><span className="text-sm font-bold">{c.name}</span></Link></Reveal>
      ); })}
    </div>
  );
}

export function CtaBand() {
  return (
    <div className="relative overflow-hidden rounded-3xl border-[1.5px] border-edge bg-indigo p-8 text-white shadow-pixel sm:p-12">
      <div className="pixel-dots absolute inset-0" aria-hidden />
      <div className="relative max-w-xl"><h2 className="text-3xl font-extrabold sm:text-4xl">Make something people want to download.</h2><p className="mt-3 text-white/80">Open your store, upload your files and keep 90% of every sale.</p><Link href="/become-a-seller" className="btn btn-lime mt-6">Become a seller <ArrowRight size={16} /></Link></div>
    </div>
  );
}

export function Steps() {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {[["Find", "Search or ask our AI assistant for the perfect asset."], ["Pay", "Check out safely with SSLCommerz (bKash, Nagad, cards)."], ["Download", "Your file unlocks instantly in your dashboard."]].map(([t, d], i) => (
        <Reveal key={t} delay={i * 0.08}><li className="card flex gap-4 p-5"><span className="font-display text-4xl font-extrabold text-indigo">{i + 1}</span><div><h3 className="font-display text-lg font-bold">{t}</h3><p className="text-sm text-muted">{d}</p></div></li></Reveal>
      ))}
    </ol>
  );
}
export { AiRecommend, money };
