"use client";
import Link from "next/link";
import { useState } from "react";
import { ShieldCheck, Lock } from "lucide-react";
import Swal from "sweetalert2";
import { useShop } from "@/components/Providers";
import { useSession } from "@/lib/auth-client";
import { Empty, PageHeader, Spinner } from "@/components/ui";
import { api } from "@/lib/api";
import { money } from "@/lib/utils";

export default function Checkout() {
  const { cart, ready } = useShop();
  const { data: session, isPending } = useSession();
  const [busy, setBusy] = useState(false);
  const subtotal = cart.reduce((s, c) => s + c.price, 0), total = cart.reduce((s, c) => s + c.finalPrice, 0);
  const user = session?.user;

  async function pay() {
    setBusy(true);
    try {
      // we send only product ids: the server decides the price
      const r = await api("/orders/checkout", { method: "POST", auth: true, body: { productIds: cart.map((c) => c._id) } });
      window.location.assign(r.data.gatewayUrl);
    } catch (e) {
      setBusy(false);
      Swal.fire({ icon: "error", title: "Checkout failed", text: e.message, confirmButtonColor: "#5b4bff" });
    }
  }
  if (!ready || isPending) return <div className="container-x py-10"><div className="skeleton h-60" /></div>;
  if (user && user.role !== "buyer") return <div className="container-x py-10"><Empty title="Buyer account needed" text="Only buyer accounts can purchase products. Sellers and admins can browse but not buy." /></div>;
  if (!cart.length) return <div className="container-x py-10"><Empty title="Your cart is empty"><Link href="/explore" className="btn btn-primary mt-3">Explore products</Link></Empty></div>;
  return (
    <div className="container-x py-10">
      <PageHeader title="Checkout" text="Review your order and pay securely." />
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <div className="card p-5"><h2 className="font-display font-bold">Buyer</h2><p className="mt-1 text-sm">{user?.name} · <span className="text-muted">{user?.email}</span></p></div>
          <div className="card divide-y divide-line">{cart.map((c) => <div key={c._id} className="flex items-center gap-3 p-3">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={c.thumbnail} alt="" className="h-14 w-20 rounded-lg object-cover" /><p className="line-clamp-1 flex-1 text-sm font-bold">{c.name}</p><p className="font-extrabold">{money(c.finalPrice)}</p></div>)}</div>
        </div>
        <div className="card h-fit space-y-2 p-5"><h2 className="font-display text-lg font-bold">Order summary</h2>
          <div className="flex justify-between text-sm"><span className="text-muted">Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="flex justify-between text-sm"><span className="text-muted">Discount</span><span>- {money(subtotal - total)}</span></div>
          <div className="flex justify-between border-t border-dashed border-line pt-2 text-lg font-extrabold"><span>Final</span><span>{money(total)}</span></div>
          <button onClick={pay} disabled={busy} className="btn btn-primary mt-2 w-full">{busy ? <Spinner size={14} /> : <Lock size={15} />}Pay with Stripe</button>
          <p className="flex items-center gap-1.5 text-xs text-muted"><ShieldCheck size={14} />Secure card payment by Stripe (test mode). Use card 4242 4242 4242 4242, any future date, any CVC. Charged in USD at ৳120 = $1.</p></div>
      </div>
    </div>
  );
}
