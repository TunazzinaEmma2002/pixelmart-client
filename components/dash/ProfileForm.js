"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { authClient, useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { Spinner, PageHeader } from "../ui";
import { ImageField } from "../ImageUpload";

export default function ProfileForm() {
  const { data: session, isPending } = useSession();
  const u = session?.user;
  const [f, setF] = useState({ name: "", image: "", phone: "", bio: "" });
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (u) setF({ name: u.name || "", image: u.image || "", phone: u.phone || "", bio: u.bio || "" }); }, [u?.id]);
  if (isPending || !u) return <div className="skeleton h-80" />;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function save(e) {
    e.preventDefault(); setBusy(true);
    try { await api("/users/me", { method: "PATCH", auth: true, body: f }); await authClient.getSession({ query: { disableCookieCache: true } }); toast.success("Profile updated"); }
    catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }
  return (
    <div><PageHeader title="My profile" text="Your public details" />
      <form onSubmit={save} className="card max-w-xl space-y-4 p-6">
        <div className="flex items-center gap-4">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={f.image || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(f.name)}`} alt="" className="h-20 w-20 rounded-2xl border-2 border-edge object-cover" /><div><p className="font-bold">{u.name}</p><p className="text-sm text-muted">{u.email}</p><span className="chip mt-1 capitalize bg-lime/60">{u.role}</span></div></div>
        <div><label className="label" htmlFor="pn">Name</label><input id="pn" className="input" value={f.name} onChange={set("name")} required /></div>
        <ImageField label="Profile photo" value={f.image} onChange={(v) => setF((x) => ({ ...x, image: v }))} />
        <div><label className="label" htmlFor="pp">Phone</label><input id="pp" className="input" value={f.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" /></div>
        <div><label className="label" htmlFor="pb">Bio</label><textarea id="pb" rows={3} className="input" value={f.bio} onChange={set("bio")} maxLength={300} /></div>
        <button className="btn btn-primary" disabled={busy}>{busy && <Spinner size={14} />}Save changes</button>
      </form>
    </div>
  );
}
