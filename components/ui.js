"use client";
import { Star, Inbox, AlertTriangle, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export function Stars({ value = 0, size = 14, count }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${value} out of 5`}>
      <span className="inline-flex">
        {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} className={i <= Math.round(value) ? "fill-amber-400 text-amber-400" : "text-line"} />)}
      </span>
      {count !== undefined && <span className="text-xs text-muted">{value ? value.toFixed(1) : "New"}{value ? ` (${count})` : ""}</span>}
    </span>
  );
}

export function Reveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

export function Spinner({ size = 18 }) {
  return <span className="inline-block animate-spin rounded-full border-2 border-current border-t-transparent" style={{ width: size, height: size }} aria-label="Loading" />;
}

export function Empty({ title = "Nothing here yet", text, children }) {
  return (
    <div className="card flex flex-col items-center gap-2 px-6 py-14 text-center">
      <Inbox className="text-muted" size={34} />
      <h3 className="text-lg font-bold">{title}</h3>
      {text && <p className="max-w-md text-sm text-muted">{text}</p>}
      {children}
    </div>
  );
}

export function ErrorBox({ error, onRetry }) {
  return (
    <div className="card flex flex-col items-center gap-2 border-coral/40 bg-coral/5 px-6 py-10 text-center">
      <AlertTriangle className="text-coral" size={30} />
      <p className="font-bold">Could not load this</p>
      <p className="text-sm text-muted">{error?.message || "Please try again."}</p>
      {onRetry && <button className="btn btn-ghost btn-sm mt-2" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function Pagination({ pagination, onPage }) {
  if (!pagination || pagination.totalPages <= 1) return null;
  const { page, totalPages } = pagination;
  const nums = [];
  for (let i = 1; i <= totalPages; i++) if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) nums.push(i);
  const out = [];
  nums.forEach((n, i) => { if (i && n - nums[i - 1] > 1) out.push("…" + n); out.push(n); });
  return (
    <nav className="mt-8 flex flex-wrap items-center justify-center gap-1.5" aria-label="Pagination">
      <button className="btn btn-ghost btn-sm" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="Previous page"><ChevronLeft size={16} /></button>
      {out.map((n) => typeof n === "string" ? <span key={n} className="px-1 text-muted">…</span> : (
        <button key={n} onClick={() => onPage(n)} aria-current={n === page ? "page" : undefined} className={`btn btn-sm ${n === page ? "btn-primary" : "btn-ghost"}`}>{n}</button>
      ))}
      <button className="btn btn-ghost btn-sm" disabled={page >= totalPages} onClick={() => onPage(page + 1)} aria-label="Next page"><ChevronRight size={16} /></button>
    </nav>
  );
}

export const CardGridSkeleton = ({ n = 8 }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} className="card overflow-hidden"><div className="skeleton h-44 rounded-none" /><div className="space-y-2 p-4"><div className="skeleton h-4 w-3/4" /><div className="skeleton h-3 w-1/2" /><div className="skeleton h-5 w-1/3" /></div></div>
    ))}
  </div>
);

export function PageHeader({ title, text, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>{text && <p className="mt-1 text-sm text-muted">{text}</p>}</div>
      {children}
    </div>
  );
}
