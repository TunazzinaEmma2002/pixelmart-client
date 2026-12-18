"use client";
import { useState } from "react";
import Link from "next/link";
import { Sparkles, Wand2 } from "lucide-react";
import { api } from "@/lib/api";
import { Spinner } from "./ui";
import { money } from "@/lib/utils";

const ideas = ["Landing page for a SaaS startup", "Clean slides for a pitch", "Fonts for a Bangla poster"];

export default function AiRecommend() {
  const [q, setQ] = useState("");
  const [state, setState] = useState({ loading: false, error: "", data: null, fallback: false });

  async function ask(e, text) {
    e?.preventDefault();
    const query = (text ?? q).trim();
    if (query.length < 3) { setState((s) => ({ ...s, error: "Tell us a little more (at least 3 characters)" })); return; }
    setQ(query);
    setState({ loading: true, error: "", data: null, fallback: false });
    try {
      const r = await api("/ai/recommend", { method: "POST", body: { query } });
      setState({ loading: false, error: "", data: r.data, fallback: !!r.fallback });
    } catch (err) {
      setState({ loading: false, error: err.message, data: null, fallback: false });
    }
  }

  return (
    <div className="card p-5 sm:p-8">
      <div className="flex items-center gap-2"><Wand2 className="text-indigo" size={22} /><h3 className="font-display text-xl font-bold">Not sure what you need? Ask AI</h3></div>
      <p className="mt-1 text-sm text-muted">Describe your project and we will pick products from the marketplace.</p>
      <form onSubmit={ask} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. I am building a food delivery app" maxLength={300} aria-label="Describe your project" />
        <button className="btn btn-primary" disabled={state.loading}>{state.loading ? <Spinner /> : <Sparkles size={16} />} Recommend</button>
      </form>
      <div className="mt-2 flex flex-wrap gap-2">{ideas.map((i) => <button key={i} type="button" onClick={() => ask(null, i)} className="chip hover:border-edge">{i}</button>)}</div>
      {state.loading && <div className="mt-5 space-y-2" aria-live="polite">{[1, 2, 3].map((i) => <div key={i} className="skeleton h-16" />)}<p className="text-xs text-muted">Thinking…</p></div>}
      {state.error && <p className="mt-4 rounded-xl bg-coral/10 p-3 text-sm text-coral" role="alert">{state.error}</p>}
      {state.data && (
        <div className="mt-5">
          {state.data.summary && <p className="mb-3 rounded-xl bg-indigo-soft p-3 text-sm">{state.data.summary}{state.fallback && <span className="block text-xs text-muted">AI is busy, so these are keyword matches.</span>}</p>}
          {state.data.recommendations?.length === 0 && <p className="text-sm text-muted">No matching products found. Try different words.</p>}
          <ul className="grid gap-3 sm:grid-cols-2">
            {state.data.recommendations?.map((r) => { const p = r.product || r; return (
              <li key={p._id}><Link href={`/product/${p._id}`} className="card flex gap-3 p-3 hover:border-edge">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.thumbnail} alt="" className="h-16 w-20 rounded-lg object-cover" /><div className="min-w-0"><p className="truncate font-bold">{p.name}</p><p className="text-xs text-muted">{money(p.finalPrice)} · {p.fileType}</p>{r.reason && <p className="mt-0.5 line-clamp-2 text-xs">{r.reason}</p>}</div></Link></li>
            ); })}
          </ul>
        </div>
      )}
    </div>
  );
}
