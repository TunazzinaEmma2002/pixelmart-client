"use client";
import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import toast from "react-hot-toast";
import { Spinner } from "./ui";

/** Uploads one picture to ImgBB (same idea as the BloodBee project) and returns its public link. */
export async function uploadImage(file) {
  const key = process.env.NEXT_PUBLIC_IMGBB_KEY;
  if (!key) throw new Error("Image upload key is missing. Add NEXT_PUBLIC_IMGBB_KEY or paste an image link.");
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file");
  if (file.size > 5 * 1024 * 1024) throw new Error("Image is too big (max 5 MB)");
  const fd = new FormData(); fd.append("image", file);
  const r = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body: fd });
  const j = await r.json().catch(() => null);
  if (!j?.success) throw new Error("Image upload failed. Try again or paste a link.");
  return j.data.display_url || j.data.url;
}

export function ImageField({ label, value, onChange, required }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  async function pick(e) {
    const f = e.target.files?.[0]; if (!f) return;
    setBusy(true);
    try { onChange(await uploadImage(f)); toast.success("Photo uploaded"); } catch (err) { toast.error(err.message); } finally { setBusy(false); e.target.value = ""; }
  }
  return (
    <div>
      <p className="label">{label}</p>
      <div className="flex items-start gap-3">
        <button type="button" onClick={() => input.current?.click()} className="grid h-24 w-32 shrink-0 place-items-center overflow-hidden rounded-xl border-2 border-dashed border-line bg-paper hover:border-edge" aria-label="Upload photo">
          {busy ? <Spinner /> : value ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={value} alt="" className="h-full w-full object-cover" /> : <span className="flex flex-col items-center gap-1 text-xs text-muted"><ImagePlus size={20} />Upload</span>}
        </button>
        <div className="min-w-0 flex-1"><input className="input" value={value} onChange={(e) => onChange(e.target.value)} placeholder="…or paste an image link" required={required} /><p className="mt-1 text-xs text-muted">JPG / PNG, max 5 MB</p></div>
        <input ref={input} type="file" accept="image/*" hidden onChange={pick} />
      </div>
    </div>
  );
}

/** value = array of links */
export function MultiImageField({ label, value, onChange, max = 6 }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  async function pick(e) {
    const files = [...(e.target.files || [])].slice(0, max - value.length); if (!files.length) return;
    setBusy(true);
    try { const urls = []; for (const f of files) urls.push(await uploadImage(f)); onChange([...value, ...urls]); toast.success(`${urls.length} photo(s) uploaded`); } catch (err) { toast.error(err.message); } finally { setBusy(false); e.target.value = ""; }
  }
  return (
    <div>
      <p className="label">{label}</p>
      <div className="flex flex-wrap gap-3">
        {value.map((u, i) => (
          <div key={u + i} className="relative h-24 w-32 overflow-hidden rounded-xl border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}<img src={u} alt="" className="h-full w-full object-cover" />
            <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/70 text-white" aria-label="Remove"><X size={12} /></button>
          </div>
        ))}
        {value.length < max && (
          <button type="button" onClick={() => input.current?.click()} className="grid h-24 w-32 place-items-center rounded-xl border-2 border-dashed border-line bg-paper hover:border-edge">
            {busy ? <Spinner /> : <span className="flex flex-col items-center gap-1 text-xs text-muted"><ImagePlus size={20} />Add photos</span>}
          </button>
        )}
        <input ref={input} type="file" accept="image/*" multiple hidden onChange={pick} />
      </div>
      <p className="mt-1 text-xs text-muted">Up to {max} preview photos. You can also paste links below.</p>
      <input className="input mt-2" placeholder="Paste image link and press Enter" onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const v = e.currentTarget.value.trim(); if (v && value.length < max) { onChange([...value, v]); e.currentTarget.value = ""; } } }} />
    </div>
  );
}
