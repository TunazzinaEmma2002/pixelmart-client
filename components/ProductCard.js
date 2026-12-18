"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Heart, GitCompare, ShoppingCart } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Stars } from "./ui";
import { useShop } from "./Providers";
import { useSession } from "@/lib/auth-client";
import { money } from "@/lib/utils";

export default function ProductCard({ p }) {
  const { wishlist, toggleWish, addToCart, cart, compare, toggleCompare } = useShop();
  const { data: session } = useSession();
  const router = useRouter();
  const wished = wishlist.includes(String(p._id));
  const inCart = cart.some((c) => c._id === p._id);
  const comparing = compare.some((c) => c._id === p._id);
  const off = p.price > p.finalPrice ? Math.round((1 - p.finalPrice / p.price) * 100) : 0;

  async function wish(e) {
    e.preventDefault();
    if (!session?.user) { toast("Log in to use your wishlist"); router.push("/login?next=/explore"); return; }
    try { const on = await toggleWish(String(p._id)); toast.success(on ? "Saved to wishlist" : "Removed from wishlist"); } catch (err) { toast.error(err.message); }
  }
  function cmp(e) {
    e.preventDefault();
    const full = toggleCompare(p);
    if (full === "full") toast.error("You can compare up to 3 products");
  }

  return (
    <motion.article whileHover={{ y: -8, rotate: -0.6 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="card group relative flex flex-col overflow-hidden hover:shadow-pixel">
      <Link href={`/product/${p._id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-indigo-soft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.thumbnail} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="chip absolute left-3 top-3 bg-solid text-white border-edge">{p.fileType}</span>
          {off > 0 && <span className="chip absolute left-3 bottom-3 bg-lime border-edge">-{off}%</span>}
        </div>
      </Link>
      <div className="absolute right-3 top-3 flex flex-col gap-1.5">
        <button onClick={wish} aria-label="Wishlist" className={`grid h-8 w-8 place-items-center rounded-full border border-edge bg-card ${wished ? "text-coral" : ""}`}><Heart size={15} className={wished ? "fill-coral" : ""} /></button>
        <button onClick={cmp} aria-label="Compare" className={`grid h-8 w-8 place-items-center rounded-full border border-edge ${comparing ? "bg-indigo text-white" : "bg-card"}`}><GitCompare size={15} /></button>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-xs font-semibold text-indigo">{p.categoryName}</p>
        <Link href={`/product/${p._id}`} className="line-clamp-2 font-display text-base font-bold leading-snug hover:text-indigo">{p.name}</Link>
        <p className="text-xs text-muted">by {p.storeName || p.sellerName}</p>
        <Stars value={p.avgRating} count={p.reviewCount} />
        <div className="mt-auto flex items-center justify-between pt-3">
          <div><span className="text-lg font-extrabold">{money(p.finalPrice)}</span>{off > 0 && <span className="ml-2 text-xs text-muted line-through">{money(p.price)}</span>}</div>
          <button disabled={inCart} onClick={() => { addToCart(p); toast.success("Added to cart"); }} className="btn btn-lime btn-sm" aria-label="Add to cart"><ShoppingCart size={14} />{inCart ? "In cart" : "Add"}</button>
        </div>
      </div>
    </motion.article>
  );
}
