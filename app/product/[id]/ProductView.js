"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, ShoppingCart, Zap, GitCompare, FileText, ShieldCheck, Download } from "lucide-react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { Stars, Spinner, Pagination, Empty } from "@/components/ui";
import ProductCard from "@/components/ProductCard";
import { useShop } from "@/components/Providers";
import { useSession } from "@/lib/auth-client";
import { useFetch } from "@/lib/useFetch";
import { api } from "@/lib/api";
import { money, bytes, dateText } from "@/lib/utils";

export default function ProductView({ product: p }) {
  const router = useRouter();
  const { data: session } = useSession();
  const { addToCart, cart, wishlist, toggleWish, toggleCompare } = useShop();
  const [img, setImg] = useState(p.previews?.[0] || p.thumbnail);
  const [page, setPage] = useState(1);
  const { data: reviews, pagination, raw, reload } = useFetch(`/products/${p._id}/reviews`, { params: { page, limit: 5 } });
  const role = session?.user?.role;
  const isBuyer = session?.user && role === "buyer";
  const { data: elig, reload: reloadElig } = useFetch(`/reviews/eligibility/${p._id}`, { auth: true, enabled: !!isBuyer });
  const [form, setForm] = useState({ rating: 5, comment: "" });
  const [busy, setBusy] = useState(false);
  const inCart = cart.some((c) => c._id === p._id);
  const off = p.price - p.finalPrice;
  const wished = wishlist.includes(String(p._id));

  function needBuyer() {
    if (!session?.user) { toast("Please log in first"); router.push(`/login?next=/product/${p._id}`); return false; }
    if (role !== "buyer") { toast.error("Only buyer accounts can purchase products"); return false; }
    return true;
  }
  const add = () => { if (!needBuyer()) return false; addToCart(p); toast.success("Added to cart"); return true; };
  const buyNow = () => { if (add() || inCart) router.push("/checkout"); };
  async function wish() {
    if (!session?.user) return router.push(`/login?next=/product/${p._id}`);
    try { const on = await toggleWish(String(p._id)); toast.success(on ? "Saved to wishlist" : "Removed"); } catch (e) { toast.error(e.message); }
  }
  async function submitReview(e) {
    e.preventDefault();
    if (form.comment.trim().length < 5) return toast.error("Write a few words about the product");
    setBusy(true);
    try { await api("/reviews", { method: "POST", auth: true, body: { productId: p._id, ...form } }); toast.success("Thanks for your review!"); setForm({ rating: 5, comment: "" }); reload(); reloadElig(); router.refresh(); }
    catch (err) { await Swal.fire({ icon: "error", title: "Could not post review", text: err.message, confirmButtonColor: "#5b4bff" }); }
    finally { setBusy(false); }
  }
  const dist = raw?.distribution || {};
  const totalR = Object.values(dist).reduce((a, b) => a + b, 0) || 0;

  return (
    <div className="container-x py-8">
      <nav className="mb-4 text-xs text-muted"><Link href="/explore" className="hover:text-black">Explore</Link> / <Link href={`/explore?category=${p.categoryName?.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="hover:text-black">{p.categoryName}</Link> / {p.name}</nav>
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="card overflow-hidden"><div className="aspect-[3/2] bg-indigo-soft">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={img} alt={p.name} className="h-full w-full object-cover" /></div></div>
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {[p.thumbnail, ...(p.previews || [])].map((s, i) => (/* eslint-disable-next-line @next/next/no-img-element */ <button key={i} onClick={() => setImg(s)} className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${img === s ? "border-indigo" : "border-line"}`}><img src={s} alt="" className="h-full w-full object-cover" /></button>))}
          </div>
          <div className="mt-8"><h2 className="text-xl font-extrabold">About this product</h2><p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">{p.tags?.map((t) => <Link key={t} href={`/explore?q=${t}`} className="chip">#{t}</Link>)}</div></div>
        </div>
        <aside>
          <div className="card sticky top-20 space-y-4 p-6">
            <div><span className="chip">{p.categoryName}</span><h1 className="mt-2 text-2xl font-extrabold">{p.name}</h1><p className="mt-1 text-sm text-muted">{p.shortDescription}</p><div className="mt-2"><Stars value={p.avgRating} count={p.reviewCount} size={16} /></div></div>
            <div className="rounded-xl border border-line bg-paper p-4 text-sm">
              <p className="mb-2 font-display font-bold">Order summary</p>
              <Row l="Subtotal" v={money(p.price)} /><Row l="Discount" v={off > 0 ? `- ${money(off)}` : money(0)} /><div className="my-2 border-t border-dashed border-line" /><Row l="Final price" v={money(p.finalPrice)} bold />
            </div>
            <div className="flex gap-2"><button onClick={buyNow} className="btn btn-primary flex-1"><Zap size={16} />Buy now</button><button onClick={add} disabled={inCart} className="btn btn-lime flex-1"><ShoppingCart size={16} />{inCart ? "In cart" : "Add to cart"}</button></div>
            <div className="flex gap-2"><button onClick={wish} className="btn btn-ghost btn-sm flex-1"><Heart size={14} className={wished ? "fill-coral text-coral" : ""} />{wished ? "Saved" : "Wishlist"}</button><button onClick={() => { const r = toggleCompare(p); if (r === "full") toast.error("You can compare up to 3 products"); else toast.success("Compare list updated"); }} className="btn btn-ghost btn-sm flex-1"><GitCompare size={14} />Compare</button></div>
            <ul className="space-y-1.5 border-t border-line pt-4 text-xs text-muted">
              <li className="flex gap-2"><FileText size={14} />{p.fileType} file · {bytes(p.fileSizeBytes || 0)}</li><li className="flex gap-2"><ShieldCheck size={14} />Secure payment with SSLCommerz</li><li className="flex gap-2"><Download size={14} />Instant private download after payment</li><li>Added {dateText(p.createdAt)} · {p.totalSales} sales</li>
            </ul>
            {p.seller && <Link href={`/creator/${p.seller._id}`} className="flex items-center gap-3 rounded-xl border border-line p-3 hover:border-edge">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.seller.image || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(p.seller.name)}`} alt="" className="h-10 w-10 rounded-full object-cover" /><div><p className="text-sm font-bold">{p.seller.storeName}</p><p className="text-xs text-muted">{p.seller.productCount} products</p></div></Link>}
          </div>
        </aside>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold">Reviews</h2>
        <div className="mt-4 grid gap-6 lg:grid-cols-[300px_1fr]">
          <div className="card h-fit p-5"><p className="font-display text-4xl font-extrabold">{p.avgRating ? p.avgRating.toFixed(1) : "—"}</p><Stars value={p.avgRating} size={16} /><p className="mb-3 text-xs text-muted">{p.reviewCount} reviews</p>
            {[5, 4, 3, 2, 1].map((s) => <div key={s} className="flex items-center gap-2 text-xs"><span className="w-3">{s}</span><div className="h-2 flex-1 overflow-hidden rounded bg-line"><div className="h-full bg-amber-400" style={{ width: `${totalR ? ((dist[s] || 0) / totalR) * 100 : 0}%` }} /></div><span className="w-5 text-right text-muted">{dist[s] || 0}</span></div>)}</div>
          <div className="space-y-3">
            {isBuyer && elig?.canReview && (
              <form onSubmit={submitReview} className="card space-y-3 border-indigo p-5"><p className="font-bold">Write your review</p>
                <div className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} onClick={() => setForm({ ...form, rating: n })} aria-label={`${n} stars`} className={`text-2xl ${n <= form.rating ? "text-amber-400" : "text-line"}`}>★</button>)}</div>
                <textarea className="input" rows={3} placeholder="What did you like?" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} maxLength={800} />
                <button className="btn btn-primary" disabled={busy}>{busy && <Spinner size={14} />}Post review</button></form>
            )}
            {isBuyer && elig && !elig.canReview && <p className="rounded-xl bg-indigo-soft p-3 text-sm">{elig.reason === "reviewed" ? "You already reviewed this product. Thank you!" : "Only verified buyers who purchased this product can review it."}</p>}
            {!reviews ? <div className="skeleton h-24" /> : reviews.length === 0 ? <Empty title="No reviews yet" text="Verified buyers can leave the first review." /> : reviews.map((r) => (
              <div key={r._id} className="card p-4"><div className="flex items-center gap-3">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={r.buyerImage || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(r.buyerName)}`} alt="" className="h-9 w-9 rounded-full object-cover" /><div><p className="text-sm font-bold">{r.buyerName} <span className="chip ml-1 bg-lime/50">Verified purchase</span></p><p className="text-xs text-muted">{dateText(r.createdAt)}</p></div><div className="ml-auto"><Stars value={r.rating} /></div></div><p className="mt-2 text-sm">{r.comment}</p></div>
            ))}
            <Pagination pagination={pagination} onPage={setPage} />
          </div>
        </div>
      </section>
      {p.related?.length > 0 && <section className="mt-14"><h2 className="mb-4 text-2xl font-extrabold">You may also like</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{p.related.map((r) => <ProductCard key={r._id} p={r} />)}</div></section>}
    </div>
  );
}
const Row = ({ l, v, bold }) => <div className={`flex justify-between ${bold ? "text-base font-extrabold" : ""}`}><span className={bold ? "" : "text-muted"}>{l}</span><span>{v}</span></div>;
