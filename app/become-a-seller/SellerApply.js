"use client";
import Link from "next/link";
import { useState } from "react";
import { BadgeDollarSign, Rocket, ShieldCheck, Store } from "lucide-react";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { useFetch } from "@/lib/useFetch";
import { api } from "@/lib/api";
import { Reveal, Spinner } from "@/components/ui";
import { StatusChip } from "@/components/dash/kit";

const TYPES = ["UI kits", "Icons", "Fonts", "E-books", "Templates", "Presentations", "Photos", "Audio"];

export default function SellerApply() {
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const { data: app, reload } = useFetch("/sellers/application/me", { auth: true, enabled: !!user });
  const [f, setF] = useState({ storeName: "", storeDescription: "", portfolioUrl: "", experience: "beginner", productTypes: [], phone: "" });
  const [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const toggle = (t) => setF((x) => ({ ...x, productTypes: x.productTypes.includes(t) ? x.productTypes.filter((y) => y !== t) : [...x.productTypes, t] }));
  async function submit(e) {
    e.preventDefault(); setErr(""); setBusy(true);
    try { await api("/sellers/apply", { method: "POST", auth: true, body: f }); toast.success("Application sent! An admin will review it."); reload(); }
    catch (x) { setErr(x.message); } finally { setBusy(false); }
  }
  const perks = [[BadgeDollarSign, "Keep 90%", "PixelMart takes a flat 10% commission."], [ShieldCheck, "Private files", "Only paying buyers can download your work."], [Store, "Your own store page", "A public page with all your products."], [Rocket, "Fast review", "Admins check each product so buyers trust your work."]];
  return (
    <div className="container-x py-12">
      <Reveal><h1 className="max-w-2xl text-4xl font-extrabold sm:text-5xl">Sell your digital work on PixelMart.</h1><p className="mt-3 max-w-xl text-muted">Apply once. After approval you can upload products and track sales and earnings from your dashboard.</p></Reveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{perks.map(([I, t, d], i) => <Reveal key={t} delay={i * 0.06}><div className="card h-full p-5"><I className="text-indigo" /><h3 className="mt-2 font-display font-bold">{t}</h3><p className="text-sm text-muted">{d}</p></div></Reveal>)}</div>
      <div className="mt-10 max-w-2xl">
        {isPending ? <div className="skeleton h-40" /> : !user ? <div className="card p-6"><p className="font-bold">Create a free account to apply.</p><div className="mt-3 flex gap-2"><Link href="/register?next=/become-a-seller" className="btn btn-primary">Register</Link><Link href="/login?next=/become-a-seller" className="btn btn-ghost">Login</Link></div></div>
        : user.role === "seller" ? <div className="card p-6"><p className="font-bold">You are already a seller 🎉</p><Link href="/dashboard/seller" className="btn btn-primary mt-3">Open seller dashboard</Link></div>
        : user.role === "admin" ? <div className="card p-6">Admins cannot become sellers.</div>
        : app?.status === "pending" ? <div className="card p-6"><p className="font-bold">Application received <StatusChip s="pending" /></p><p className="mt-1 text-sm text-muted">Store: {app.storeName}. An admin will review it soon.</p></div>
        : (<form onSubmit={submit} className="card space-y-4 p-6">
          {app?.status === "rejected" && <p className="rounded-lg bg-coral/10 p-3 text-sm text-coral">Your last application was rejected: {app.reviewNote}. You can apply again.</p>}
          <h2 className="font-display text-xl font-bold">Seller application</h2>
          <div><label className="label" htmlFor="sn">Store name</label><input id="sn" className="input" value={f.storeName} onChange={set("storeName")} required /></div>
          <div><label className="label" htmlFor="sd">About your store</label><textarea id="sd" rows={4} className="input" value={f.storeDescription} onChange={set("storeDescription")} required /></div>
          <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="ph">Phone</label><input id="ph" className="input" value={f.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" required /></div><div><label className="label" htmlFor="ex">Experience</label><select id="ex" className="input" value={f.experience} onChange={set("experience")}><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="expert">Expert</option></select></div></div>
          <div><label className="label" htmlFor="pf">Portfolio link (optional)</label><input id="pf" className="input" value={f.portfolioUrl} onChange={set("portfolioUrl")} placeholder="https://…" /></div>
          <div><p className="label">What will you sell?</p><div className="flex flex-wrap gap-2">{TYPES.map((t) => <button type="button" key={t} onClick={() => toggle(t)} className={`chip ${f.productTypes.includes(t) ? "!bg-solid !text-white" : ""}`}>{t}</button>)}</div></div>
          {err && <p role="alert" className="rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">{err}</p>}
          <button className="btn btn-primary" disabled={busy}>{busy && <Spinner size={14} />}Send application</button></form>)}
      </div>
    </div>
  );
}
