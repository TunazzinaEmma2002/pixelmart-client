"use client";
import Link from "next/link";
import { Trash2, ShoppingBag } from "lucide-react";
import { useShop } from "@/components/Providers";
import { Empty, PageHeader } from "@/components/ui";
import { money } from "@/lib/utils";

export default function Cart() {
  const { cart, removeFromCart, ready } = useShop();
  const subtotal = cart.reduce((s, c) => s + c.price, 0), total = cart.reduce((s, c) => s + c.finalPrice, 0);
  return (
    <div className="container-x py-10">
      <PageHeader title="Your cart" text={`${cart.length} item${cart.length === 1 ? "" : "s"}`} />
      {!ready ? <div className="skeleton h-40" /> : cart.length === 0 ? <Empty title="Your cart is empty" text="Find something you love in the marketplace."><Link href="/explore" className="btn btn-primary mt-3"><ShoppingBag size={16} />Explore products</Link></Empty> : (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <ul className="space-y-3">{cart.map((c) => (
            <li key={c._id} className="card flex items-center gap-4 p-3">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={c.thumbnail} alt="" className="h-20 w-28 rounded-lg object-cover" />
              <div className="min-w-0 flex-1"><Link href={`/product/${c._id}`} className="line-clamp-1 font-bold hover:text-indigo">{c.name}</Link><p className="text-xs text-muted">{c.storeName} · {c.fileType}</p><p className="mt-1 font-extrabold">{money(c.finalPrice)}{c.price > c.finalPrice && <span className="ml-2 text-xs font-normal text-muted line-through">{money(c.price)}</span>}</p></div>
              <button onClick={() => removeFromCart(c._id)} className="btn btn-danger btn-sm" aria-label="Remove"><Trash2 size={14} /></button></li>))}</ul>
          <div className="card h-fit space-y-2 p-5"><h2 className="font-display text-lg font-bold">Order summary</h2>
            <div className="flex justify-between text-sm"><span className="text-muted">Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted">Discount</span><span>- {money(subtotal - total)}</span></div>
            <div className="flex justify-between border-t border-dashed border-line pt-2 text-lg font-extrabold"><span>Final</span><span>{money(total)}</span></div>
            <Link href="/checkout" className="btn btn-primary mt-2 w-full">Go to checkout</Link></div>
        </div>)}
    </div>
  );
}
