"use client";
import Link from "next/link";
import { useState } from "react";
import { Download, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { useFetch } from "@/lib/useFetch";
import { api, downloadFile } from "@/lib/api";
import { Empty, ErrorBox, PageHeader, Pagination, Stars, Spinner } from "../ui";
import { Stat, Panel, BarChartBox, LineChartBox, StatusChip, Table } from "./kit";
import { money, dateText } from "@/lib/utils";

export function BuyerOverview() {
  const { data: d, loading, error, reload } = useFetch("/orders/overview", { auth: true });
  if (loading) return <div className="skeleton h-96" />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;
  return (
    <div className="space-y-6"><PageHeader title="Buyer overview" text="Your purchases at a glance" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Stat label="Total purchases" value={d.totalPurchases} /><Stat label="Total spent" value={money(d.totalSpent)} /><Stat label="Downloadable files" value={d.downloadable} /><Stat label="Reviews written" value={d.totalReviews} /></div>
      <div className="grid gap-6 xl:grid-cols-2"><Panel title="Spending (last 6 months)"><LineChartBox data={d.monthly} series={[{ key: "spent", name: "Spent (BDT)" }]} /></Panel><Panel title="Orders per month"><BarChartBox data={d.monthly} series={[{ key: "orders", name: "Orders" }]} /></Panel></div>
      <Panel title="Recent purchases" right={<Link href="/dashboard/buyer/purchases" className="text-sm font-semibold text-indigo">View all</Link>}>
        {d.recentPurchases?.length ? <ul className="divide-y divide-line">{d.recentPurchases.map((o) => <li key={o._id} className="flex items-center justify-between py-2 text-sm"><span>{o.items.map((i) => i.name).join(", ")}<span className="block text-xs text-muted">{dateText(o.paidAt)} · {o.orderNo}</span></span><b>{money(o.total)}</b></li>)}</ul> : <Empty title="No purchases yet" text="Your paid orders will show here." />}</Panel>
    </div>
  );
}

export function Purchases() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("paid");
  const [busy, setBusy] = useState("");
  const { data, pagination, loading, error, reload } = useFetch("/orders/mine", { auth: true, params: { page, paymentStatus: status } });
  async function dl(o, i) {
    setBusy(o._id + i.productId);
    try { await downloadFile(o._id, i.productId, i.fileName); toast.success("Download started"); reload(); }
    catch (e) { Swal.fire({ icon: "error", title: "Download failed", text: e.message, confirmButtonColor: "#5b4bff" }); }
    finally { setBusy(""); }
  }
  return (
    <div><PageHeader title="My purchases" text="Download your files any time">
      <select className="input w-40" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status"><option value="paid">Paid</option><option value="unpaid">Unpaid</option><option value="failed">Failed</option><option value="all">All</option></select></PageHeader>
      {loading ? <div className="skeleton h-60" /> : error ? <ErrorBox error={error} onRetry={reload} /> : !data?.length ? <Empty title="No orders found" text="Buy something and it will appear here." /> : (
        <div className="space-y-4">{data.map((o) => (
          <div key={o._id} className="card p-4"><div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm"><span className="font-bold">{o.orderNo}</span><span className="text-muted">{dateText(o.paidAt || o.createdAt)} · Tran: {o.tranId}</span><StatusChip s={o.paymentStatus} /></div>
            {o.items.map((i) => <div key={i.productId} className="flex items-center gap-3 border-t border-line py-2">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={i.thumbnail} alt="" className="h-12 w-16 rounded-lg object-cover" /><div className="min-w-0 flex-1"><Link href={`/product/${i.productId}`} className="line-clamp-1 text-sm font-bold hover:text-indigo">{i.name}</Link><p className="text-xs text-muted">{money(i.price)} · downloaded {i.downloadCount || 0}×</p></div>
              {o.paymentStatus === "paid" && <button onClick={() => dl(o, i)} disabled={busy === o._id + i.productId} className="btn btn-lime btn-sm">{busy === o._id + i.productId ? <Spinner size={12} /> : <Download size={14} />}Download</button>}</div>)}
            <p className="border-t border-line pt-2 text-right text-sm">Total <b>{money(o.total)}</b></p></div>))}</div>)}
      <Pagination pagination={pagination} onPage={setPage} />
    </div>
  );
}

export function MyReviews() {
  const [page, setPage] = useState(1);
  const { data, pagination, loading, error, reload } = useFetch("/reviews/mine", { auth: true, params: { page } });
  const [edit, setEdit] = useState(null);
  async function save() {
    try { await api(`/reviews/${edit._id}`, { method: "PATCH", auth: true, body: { rating: edit.rating, comment: edit.comment } }); toast.success("Review updated"); setEdit(null); reload(); } catch (e) { toast.error(e.message); }
  }
  async function del(r) {
    const c = await Swal.fire({ title: "Delete this review?", icon: "warning", showCancelButton: true, confirmButtonColor: "#ff6b4a" });
    if (!c.isConfirmed) return;
    try { await api(`/reviews/${r._id}`, { method: "DELETE", auth: true }); toast.success("Review deleted"); reload(); } catch (e) { toast.error(e.message); }
  }
  return (
    <div><PageHeader title="My reviews" />
      {loading ? <div className="skeleton h-40" /> : error ? <ErrorBox error={error} onRetry={reload} /> : !data?.length ? <Empty title="No reviews yet" text="Review products you bought from their page." /> : <div className="space-y-3">{data.map((r) => (
        <div key={r._id} className="card p-4">{edit?._id === r._id ? (
          <div className="space-y-2"><div className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <button key={n} onClick={() => setEdit({ ...edit, rating: n })} className={`text-2xl ${n <= edit.rating ? "text-amber-400" : "text-line"}`}>★</button>)}</div><textarea className="input" rows={3} value={edit.comment} onChange={(e) => setEdit({ ...edit, comment: e.target.value })} /><div className="flex gap-2"><button className="btn btn-primary btn-sm" onClick={save}>Save</button><button className="btn btn-ghost btn-sm" onClick={() => setEdit(null)}>Cancel</button></div></div>
        ) : (<><div className="flex items-center justify-between gap-2"><Link href={`/product/${r.productId}`} className="font-bold hover:text-indigo">{r.productName}</Link><StatusChip s={r.status} /></div><div className="my-1"><Stars value={r.rating} /></div><p className="text-sm">{r.comment}</p><p className="mt-1 text-xs text-muted">{dateText(r.createdAt)}</p>{r.status === "removed" && <p className="mt-1 text-xs text-coral">Removed by admin: {r.removalReason}</p>}
          {r.status === "published" && <div className="mt-3 flex gap-2"><button className="btn btn-ghost btn-sm" onClick={() => setEdit({ _id: r._id, rating: r.rating, comment: r.comment })}>Edit</button><button className="btn btn-danger btn-sm" onClick={() => del(r)}><Trash2 size={13} />Delete</button></div>}</>)}</div>))}</div>}
      <Pagination pagination={pagination} onPage={setPage} />
    </div>
  );
}
