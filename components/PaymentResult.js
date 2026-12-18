"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, XCircle, MinusCircle } from "lucide-react";
import { useFetch } from "@/lib/useFetch";
import { useShop } from "./Providers";
import { money } from "@/lib/utils";

const T = {
  success: { I: CheckCircle2, c: "text-emerald-600", title: "Payment successful", text: "Your files are ready to download." },
  failed: { I: XCircle, c: "text-coral", title: "Payment failed", text: "Your payment could not be completed and you were not charged." },
  cancelled: { I: MinusCircle, c: "text-amber-500", title: "Payment cancelled", text: "You cancelled the payment. Your cart is still saved." },
};
export default function PaymentResult({ kind }) {
  const tran = useSearchParams().get("tran_id");
  const { clearCart } = useShop();
  const { data: order, loading } = useFetch(`/orders/by-tran/${tran}`, { auth: true, enabled: !!tran });
  const t = T[kind];
  useEffect(() => { if (kind === "success" && order?.paymentStatus === "paid") clearCart(); }, [kind, order, clearCart]);
  return (
    <div className="container-x grid min-h-[65vh] place-items-center py-12">
      <div className="card w-full max-w-lg p-8 text-center shadow-pixel">
        <t.I className={`mx-auto ${t.c}`} size={56} />
        <h1 className="mt-3 text-3xl font-extrabold">{t.title}</h1><p className="mt-1 text-sm text-muted">{t.text}</p>
        {tran && <p className="mt-4 text-xs text-muted">Transaction ID: <b className="text-ink">{tran}</b></p>}
        {loading && tran && <div className="skeleton mx-auto mt-4 h-16" />}
        {order && <div className="mt-4 rounded-xl bg-paper p-4 text-left text-sm"><p className="font-bold">Order {order.orderNo}</p>{order.items?.map((i) => <p key={i.productId} className="flex justify-between"><span className="line-clamp-1">{i.name}</span><span>{money(i.price)}</span></p>)}<p className="mt-2 flex justify-between border-t border-line pt-2 font-extrabold"><span>Total</span><span>{money(order.total)}</span></p></div>}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {kind === "success" ? <Link href="/dashboard/buyer/purchases" className="btn btn-primary">Go to my downloads</Link> : <Link href="/cart" className="btn btn-primary">Back to cart</Link>}
          <Link href="/explore" className="btn btn-ghost">Keep shopping</Link>
        </div>
      </div>
    </div>
  );
}
