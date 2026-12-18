"use client";
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import { monthText } from "@/lib/utils";

const COLORS = ["#8b5cf6", "#c6f432", "#ff6b8a", "#f4f0ff", "#9b8cff", "#f5b942", "#2bb3a3", "#8a8798"];

export function Stat({ label, value, sub, tone = "bg-card" }) {
  return <div className={`card p-4 ${tone}`}><p className="text-xs font-semibold text-muted">{label}</p><p className="mt-1 font-display text-2xl font-extrabold">{value}</p>{sub && <p className="text-xs text-muted">{sub}</p>}</div>;
}
export const Panel = ({ title, children, right }) => <section className="card p-5"><div className="mb-3 flex items-center justify-between gap-2"><h2 className="font-display text-lg font-bold">{title}</h2>{right}</div>{children}</section>;

const Box = ({ children, h = 260 }) => <div style={{ height: h }} className="w-full"><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div>;
const axis = { tick: { fontSize: 11, fill: "#a79cc7" }, axisLine: false, tickLine: false };
const fmtM = (m) => monthText(m);

export function BarChartBox({ data, x = "month", series }) {
  return <Box><BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#2b2048" vertical={false} /><XAxis dataKey={x} tickFormatter={fmtM} {...axis} /><YAxis {...axis} width={40} allowDecimals={false} /><Tooltip labelFormatter={fmtM} contentStyle={{ background: "#140d24", border: "1px solid #7c5cff", borderRadius: 12, color: "#f4f0ff" }} itemStyle={{ color: "#f4f0ff" }} />{series.length > 1 && <Legend />}{series.map((s, i) => <Bar key={s.key} dataKey={s.key} name={s.name} fill={COLORS[i]} radius={[6, 6, 0, 0]} />)}</BarChart></Box>;
}
export function LineChartBox({ data, x = "month", series }) {
  return <Box><AreaChart data={data}><defs>{series.map((s, i) => <linearGradient key={s.key} id={`g${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={COLORS[i]} stopOpacity={0.35} /><stop offset="95%" stopColor={COLORS[i]} stopOpacity={0} /></linearGradient>)}</defs><CartesianGrid strokeDasharray="3 3" stroke="#2b2048" vertical={false} /><XAxis dataKey={x} tickFormatter={fmtM} {...axis} /><YAxis {...axis} width={48} />
    <Tooltip labelFormatter={fmtM} contentStyle={{ background: "#140d24", border: "1px solid #7c5cff", borderRadius: 12, color: "#f4f0ff" }} itemStyle={{ color: "#f4f0ff" }} />{series.length > 1 && <Legend />}{series.map((s, i) => <Area key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={COLORS[i]} strokeWidth={2.5} fill={`url(#g${i})`} />)}</AreaChart></Box>;
}
export function PieBox({ data }) {
  return <Box><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>{data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip contentStyle={{ background: "#140d24", border: "1px solid #7c5cff", borderRadius: 12 }} itemStyle={{ color: "#f4f0ff" }} /><Legend /></PieChart></Box>;
}

export function Table({ cols, rows, empty = "Nothing to show" }) {
  return (
    <div className="card overflow-x-auto"><table className="w-full min-w-[640px] text-sm">
      <thead><tr className="border-b border-line bg-paper text-left text-xs uppercase tracking-wide text-muted">{cols.map((c) => <th key={c.h} className="px-4 py-3 font-semibold">{c.h}</th>)}</tr></thead>
      <tbody>{rows.length === 0 ? <tr><td colSpan={cols.length} className="px-4 py-10 text-center text-muted">{empty}</td></tr> : rows.map((r, i) => <tr key={r._id || i} className="border-b border-line/70 last:border-0 hover:bg-paper/60">{cols.map((c) => <td key={c.h} className="px-4 py-3 align-middle">{c.r(r)}</td>)}</tr>)}</tbody>
    </table></div>
  );
}
export const StatusChip = ({ s }) => {
  const m = { approved: "bg-emerald-100 text-emerald-700", paid: "bg-emerald-100 text-emerald-700", active: "bg-emerald-100 text-emerald-700", published: "bg-emerald-100 text-emerald-700", completed: "bg-emerald-100 text-emerald-700", pending: "bg-amber-100 text-amber-700", unpaid: "bg-amber-100 text-amber-700", initiated: "bg-amber-100 text-amber-700", rejected: "bg-red-100 text-red-700", failed: "bg-red-100 text-red-700", blocked: "bg-red-100 text-red-700", removed: "bg-red-100 text-red-700", archived: "bg-slate-200 text-slate-700", cancelled: "bg-slate-200 text-slate-700" };
  return <span className={`chip border-transparent capitalize ${m[s] || ""}`}>{s}</span>;
};
export function Filters({ q, onQ, placeholder = "Search…", children }) {
  return <div className="mb-4 flex flex-wrap gap-2">{onQ && <input className="input max-w-xs" value={q} onChange={(e) => onQ(e.target.value)} placeholder={placeholder} aria-label="Search" />}{children}</div>;
}
import { useEffect, useState } from "react";
export function useDebounced(v, ms = 350) { const [d, setD] = useState(v); useEffect(() => { const t = setTimeout(() => setD(v), ms); return () => clearTimeout(t); }, [v, ms]); return d; }
