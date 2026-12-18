"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "./ui";
import Logo from "./Logo";
import { PASSWORD_HELP, passwordOk } from "@/lib/utils";

const Google = () => <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden><path fill="#FFC107" d="M43.6 20H24v8h11.3C33.7 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-4z" /><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3-11.300-7.300l-6.5 5C9.500 39.600 16.200 44 24 44z" /><path fill="#1976D2" d="M43.600 20H24v8h11.300c-.8 2.2-2.200 4.200-4.100 5.600l6.200 5.200C37 39.200 44 34 44 24c0-1.300-.1-2.700-.4-4z" /></svg>;

export default function AuthForm({ mode }) {
  const isReg = mode === "register";
  const router = useRouter();
  const sp = useSearchParams();
  const next = sp.get("next") && sp.get("next").startsWith("/") ? sp.get("next") : "/";
  const [f, setF] = useState({ name: "", email: "", image: "", password: "" });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function upload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const key = process.env.NEXT_PUBLIC_IMGBB_KEY;
    if (!key) return toast.error("Image upload is not set up. Paste a photo link instead.");
    const fd = new FormData(); fd.append("image", file);
    const t = toast.loading("Uploading photo…");
    try { const r = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body: fd }); const j = await r.json(); if (!j.success) throw new Error(); setF((x) => ({ ...x, image: j.data.url })); toast.success("Photo uploaded", { id: t }); }
    catch { toast.error("Upload failed. Paste a photo link instead.", { id: t }); }
  }

  async function submit(e) {
    e.preventDefault();
    setErr("");
    if (isReg) {
      if (f.name.trim().length < 2) return setErr("Please enter your name");
      if (!passwordOk(f.password)) return setErr(PASSWORD_HELP);
    }
    setBusy(true);
    const res = isReg
      ? await authClient.signUp.email({ name: f.name.trim(), email: f.email.trim(), password: f.password, image: f.image.trim() || undefined })
      : await authClient.signIn.email({ email: f.email.trim(), password: f.password });
    setBusy(false);
    if (res.error) return setErr(res.error.message || "Something went wrong. Please try again.");
    toast.success(isReg ? "Welcome to PixelMart!" : "Welcome back!");
    window.location.assign(next); // full load so the new session cookie is picked up everywhere
  }

  async function google() {
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: next });
    if (error) setErr("Google login is not available right now.");
  }

  return (
    <div className="container-x grid min-h-[75vh] place-items-center py-10">
      <div className="card w-full max-w-md p-6 shadow-pixel sm:p-8">
        <Logo />
        <h1 className="mt-4 text-2xl font-extrabold">{isReg ? "Create your account" : "Welcome back"}</h1>
        <p className="text-sm text-muted">{isReg ? "Join as a buyer. You can apply to become a seller later." : "Log in to see your dashboard and downloads."}</p>
        <form onSubmit={submit} className="mt-5 space-y-3" noValidate>
          {isReg && <div><label className="label" htmlFor="name">Name</label><input id="name" className="input" value={f.name} onChange={set("name")} autoComplete="name" required /></div>}
          <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" className="input" value={f.email} onChange={set("email")} autoComplete="email" required /></div>
          {isReg && <div><label className="label" htmlFor="image">Photo (link or upload)</label><input id="image" className="input" value={f.image} onChange={set("image")} placeholder="https://…" /><input type="file" accept="image/*" onChange={upload} className="mt-2 text-xs" aria-label="Upload photo" /></div>}
          <div><label className="label" htmlFor="password">Password</label>
            <div className="relative"><input id="password" type={show ? "text" : "password"} className="input pr-10" value={f.password} onChange={set("password")} autoComplete={isReg ? "new-password" : "current-password"} required />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" aria-label="Show password">{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>
            {isReg && <p className="mt-1 text-xs text-muted">{PASSWORD_HELP}</p>}</div>
          {err && <p role="alert" className="rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">{err}</p>}
          <button className="btn btn-primary w-full" disabled={busy}>{busy && <Spinner size={14} />}{isReg ? "Create account" : "Log in"}</button>
        </form>
        <div className="my-4 flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-line" />or<span className="h-px flex-1 bg-line" /></div>
        <button onClick={google} className="btn btn-ghost w-full"><Google />Continue with Google</button>
        <p className="mt-5 text-center text-sm text-muted">{isReg ? "Already have an account? " : "New to PixelMart? "}<Link className="font-bold text-indigo" href={isReg ? `/login?next=${encodeURIComponent(next)}` : `/register?next=${encodeURIComponent(next)}`}>{isReg ? "Log in" : "Register"}</Link></p>
        {!isReg && <DemoLogins setF={setF} />}
      </div>
    </div>
  );
}
function DemoLogins({ setF }) {
  const d = [["Admin", "admin@pixelmart.com"], ["Seller", "seller@pixelmart.com"], ["Buyer", "buyer@pixelmart.com"]];
  return <div className="mt-4 rounded-xl bg-indigo-soft p-3 text-xs"><p className="mb-2 font-bold">Demo accounts (password: Demo@123)</p><div className="flex gap-2">{d.map(([l, e]) => <button key={l} type="button" className="chip hover:border-edge" onClick={() => setF((x) => ({ ...x, email: e, password: "Demo@123" }))}>{l}</button>)}</div></div>;
}
