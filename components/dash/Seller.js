"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Pencil, Trash2, Upload } from "lucide-react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { useFetch } from "@/lib/useFetch";
import { api } from "@/lib/api";
import { ImageField, MultiImageField } from "../ImageUpload";
import { Empty, ErrorBox, PageHeader, Pagination, Spinner, Stars } from "../ui";
import { Stat, Panel, BarChartBox, LineChartBox, StatusChip, Table, Filters, useDebounced } from "./kit";
import { money, dateText, bytes, FILE_TYPES, monthText } from "@/lib/utils";

export function SellerOverview() {
  const { data: d, loading, error, reload } = useFetch("/seller/overview", { auth: true });
  if (loading) return <div className="skeleton h-96" />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;
  return (
    <div className="space-y-6"><PageHeader title="Seller overview" text="Your store performance"><Link href="/dashboard/seller/add-product" className="btn btn-primary btn-sm">Add product</Link></PageHeader>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Stat label="Products" value={d.totalProducts} sub={`${d.approved} live · ${d.pending} pending · ${d.rejected} rejected`} /><Stat label="Total sales" value={d.totalSales} /><Stat label="Gross sales" value={money(d.grossSales)} /><Stat label="Your earnings (90%)" value={money(d.estimatedEarnings)} tone="bg-lime/40" /><Stat label="Platform commission" value={money(d.commission)} /><Stat label="Avg rating" value={d.avgRating || "—"} /><Stat label="Reviews" value={d.totalReviews} /><Stat label="Archived" value={d.archived} /></div>
      <div className="grid gap-6 xl:grid-cols-2"><Panel title="Monthly earnings"><LineChartBox data={d.monthly} series={[{ key: "earnings", name: "Earnings (BDT)" }]} /></Panel><Panel title="Monthly sales"><BarChartBox data={d.monthly} series={[{ key: "sales", name: "Sales" }]} /></Panel></div>
      <Panel title="Best selling products">{d.bestSelling?.length ? <ul className="divide-y divide-line">{d.bestSelling.map((p) => <li key={p._id} className="flex items-center gap-3 py-2 text-sm">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.thumbnail} alt="" className="h-10 w-14 rounded object-cover" /><span className="flex-1 font-bold">{p.name}</span><span>{p.totalSales} sales</span></li>)}</ul> : <Empty title="No sales yet" />}</Panel>
    </div>
  );
}

export function SellerProducts() {
  const [page, setPage] = useState(1), [status, setStatus] = useState("all"), [q, setQ] = useState("");
  const dq = useDebounced(q);
  const { data, pagination, loading, error, reload } = useFetch("/seller/products", { auth: true, params: { page, status, q: dq } });
  async function del(p) {
    const c = await Swal.fire({ title: `Delete "${p.name}"?`, text: "If it already has sales it will be archived instead.", icon: "warning", showCancelButton: true, confirmButtonColor: "#ff6b4a" });
    if (!c.isConfirmed) return;
    try { const r = await api(`/seller/products/${p._id}`, { method: "DELETE", auth: true }); toast.success(r.message); reload(); } catch (e) { toast.error(e.message); }
  }
  return (
    <div><PageHeader title="My products"><Link href="/dashboard/seller/add-product" className="btn btn-primary btn-sm">Add product</Link></PageHeader>
      <Filters q={q} onQ={(v) => { setQ(v); setPage(1); }} placeholder="Search my products"><select className="input w-40" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">{["all", "approved", "pending", "rejected", "archived"].map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}</select></Filters>
      {loading ? <div className="skeleton h-60" /> : error ? <ErrorBox error={error} onRetry={reload} /> : (
        <Table empty="No products yet" rows={data || []} cols={[
          { h: "Product", r: (p) => <div className="flex items-center gap-3">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.thumbnail} alt="" className="h-10 w-14 rounded object-cover" /><div><p className="font-bold">{p.name}</p><p className="text-xs text-muted">{p.categoryName} · {p.fileType}</p>{p.status === "rejected" && p.rejectionReason && <p className="text-xs text-coral">Reason: {p.rejectionReason}</p>}</div></div> },
          { h: "Price", r: (p) => money(p.finalPrice) }, { h: "Sales", r: (p) => p.totalSales }, { h: "Rating", r: (p) => <Stars value={p.avgRating} /> }, { h: "Status", r: (p) => <StatusChip s={p.status} /> },
          { h: "Actions", r: (p) => <div className="flex gap-1.5"><Link href={`/dashboard/seller/products/${p._id}`} className="btn btn-ghost btn-sm"><Pencil size={13} />Edit</Link><button onClick={() => del(p)} className="btn btn-danger btn-sm" aria-label="Delete"><Trash2 size={13} /></button></div> },
        ]} />)}
      <Pagination pagination={pagination} onPage={setPage} />
    </div>
  );
}

export function ProductForm({ id }) {
  const router = useRouter();
  const { data: cats } = useFetch("/categories");
  const { data: existing, loading } = useFetch(`/seller/products/${id}`, { auth: true, enabled: !!id });
  const blank = { name: "", categoryId: "", shortDescription: "", description: "", thumbnail: "", previews: [], price: "", discountPrice: "", tags: "", fileType: "ZIP", fileId: "", fileName: "" };
  const [f, setF] = useState(blank);
  const [busy, setBusy] = useState(false), [up, setUp] = useState(false);
  const [errs, setErrs] = useState("");
  useEffect(() => { if (existing) setF({ ...existing, categoryId: String(existing.categoryId), previews: existing.previews || [], tags: (existing.tags || []).join(", "), discountPrice: existing.discountPrice ?? "", price: existing.price }); }, [existing]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function upload(e) {
    const file = e.target.files?.[0]; if (!file) return;
    if (file.size > 4 * 1024 * 1024) return toast.error("File is too big. Maximum is 4 MB.");
    setUp(true);
    try {
      const fd = new FormData(); fd.append("file", file);
      const r = await api("/seller/files", { method: "POST", auth: true, form: fd });
      setF((x) => ({ ...x, fileId: r.data.fileId, fileName: r.data.fileName, fileType: r.data.fileType, fileSizeBytes: r.data.size })); toast.success("File uploaded privately");
    } catch (err) { toast.error(err.message); } finally { setUp(false); }
  }
  async function submit(e) {
    e.preventDefault(); setErrs("");
    const body = { name: f.name, categoryId: f.categoryId, shortDescription: f.shortDescription, description: f.description, thumbnail: f.thumbnail, previews: f.previews, fileId: f.fileId, price: Number(f.price), discountPrice: f.discountPrice === "" ? undefined : Number(f.discountPrice), tags: f.tags.split(",").map((s) => s.trim()).filter(Boolean), fileType: f.fileType };
    if (!body.fileId) return setErrs("Please upload the product file");
    if (!body.thumbnail) return setErrs("Please add a thumbnail picture");
    if (!body.previews.length) return setErrs("Please add at least one preview picture");
    setBusy(true);
    try { await api(id ? `/seller/products/${id}` : "/seller/products", { method: id ? "PATCH" : "POST", auth: true, body }); toast.success(id ? "Product updated" : "Submitted for admin approval"); router.push("/dashboard/seller/products"); }
    catch (err) { setErrs(err.message); } finally { setBusy(false); }
  }
  if (id && loading) return <div className="skeleton h-96" />;
  return (
    <div><PageHeader title={id ? "Edit product" : "Add product"} text="New products stay pending until an admin approves them." />
      <form onSubmit={submit} className="card grid gap-4 p-6 md:grid-cols-2">
        <div className="md:col-span-2"><label className="label" htmlFor="n">Product name</label><input id="n" className="input" value={f.name} onChange={set("name")} required /></div>
        <div><label className="label" htmlFor="c">Category</label><select id="c" className="input" value={f.categoryId} onChange={set("categoryId")} required><option value="">Choose…</option>{(cats || []).map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select></div>
        <div><label className="label" htmlFor="t">File type</label><select id="t" className="input" value={f.fileType} onChange={set("fileType")}>{FILE_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="md:col-span-2"><label className="label" htmlFor="sd">Short description</label><input id="sd" className="input" value={f.shortDescription} onChange={set("shortDescription")} maxLength={200} required /></div>
        <div className="md:col-span-2"><label className="label" htmlFor="d">Full description</label><textarea id="d" rows={5} className="input" value={f.description} onChange={set("description")} required /></div>
        <div className="md:col-span-2"><ImageField label="Thumbnail (main picture)" value={f.thumbnail} onChange={(v) => setF((x) => ({ ...x, thumbnail: v }))} required /></div>
        <div><label className="label" htmlFor="tg">Tags (comma separated)</label><input id="tg" className="input" value={f.tags} onChange={set("tags")} placeholder="ui, dark, dashboard" required /></div>
        <div className="md:col-span-2"><MultiImageField label="Preview pictures" value={f.previews} onChange={(v) => setF((x) => ({ ...x, previews: v }))} /></div>
        <div><label className="label" htmlFor="pr">Price (BDT)</label><input id="pr" type="number" min="1" className="input" value={f.price} onChange={set("price")} required /></div>
        <div><label className="label" htmlFor="dp">Discount price (optional)</label><input id="dp" type="number" min="0" className="input" value={f.discountPrice} onChange={set("discountPrice")} /></div>
        <div className="md:col-span-2 rounded-xl border-2 border-dashed border-line p-4"><label className="label" htmlFor="fl">Private product file (max 4 MB)</label><input id="fl" type="file" onChange={upload} className="text-sm" />{up && <p className="mt-2 flex items-center gap-2 text-sm"><Spinner size={14} />Uploading…</p>}{f.fileId && !up && <p className="mt-2 text-sm text-emerald-700"><Upload className="mr-1 inline" size={14} />{f.fileName} {f.fileSizeBytes ? `· ${bytes(f.fileSizeBytes)}` : ""} ready</p>}</div>
        {errs && <p role="alert" className="md:col-span-2 rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">{errs}</p>}
        <div className="md:col-span-2 flex gap-2"><button className="btn btn-primary" disabled={busy || up}>{busy && <Spinner size={14} />}{id ? "Save changes" : "Submit product"}</button><Link href="/dashboard/seller/products" className="btn btn-ghost">Cancel</Link></div>
      </form>
    </div>
  );
}

export function SellerSales() {
  const [page, setPage] = useState(1);
  const { data, pagination, loading, error, reload } = useFetch("/seller/sales", { auth: true, params: { page } });
  return (
    <div><PageHeader title="Sales" text="Every paid sale of your products" />
      {loading ? <div className="skeleton h-60" /> : error ? <ErrorBox error={error} onRetry={reload} /> : <Table empty="No sales yet" rows={data || []} cols={[{ h: "Order", r: (r) => r.orderNo }, { h: "Product", r: (r) => <b>{r.product}</b> }, { h: "Buyer", r: (r) => r.buyerName || r.buyerEmail }, { h: "Date", r: (r) => dateText(r.purchasedAt) }, { h: "Price", r: (r) => money(r.gross) }, { h: "Commission", r: (r) => money(r.commission) }, { h: "You earn", r: (r) => <b>{money(r.net ?? r.sellerEarning)}</b> }]} />}
      <Pagination pagination={pagination} onPage={setPage} />
    </div>
  );
}

export function SellerEarnings() {
  const { data: d, loading, error, reload } = useFetch("/seller/earnings", { auth: true });
  if (loading) return <div className="skeleton h-80" />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;
  return (
    <div className="space-y-6"><PageHeader title="Earnings" text={`PixelMart keeps ${Math.round(d.commissionRate * 100)}% commission. You get ${Math.round((1 - d.commissionRate) * 100)}%.`} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Stat label="Gross sales" value={money(d.gross)} /><Stat label="Commission" value={money(d.commission)} /><Stat label="Net earnings" value={money(d.net)} tone="bg-lime/40" /><Stat label="Sales" value={d.sales} /></div>
      <Panel title="Net earnings by month"><BarChartBox data={[...d.history].reverse()} x="month" series={[{ key: "net", name: "Net (BDT)" }, { key: "commission", name: "Commission" }]} /></Panel>
      <Table empty="No earnings yet" rows={d.history.map((h) => ({ ...h, _id: h.month }))} cols={[{ h: "Month", r: (h) => monthText(h.month) }, { h: "Sales", r: (h) => h.sales }, { h: "Gross", r: (h) => money(h.gross) }, { h: "Commission", r: (h) => money(h.commission) }, { h: "Net", r: (h) => <b>{money(h.net)}</b> }]} />
    </div>
  );
}

export function SellerReviews() {
  const [page, setPage] = useState(1);
  const { data, pagination, loading, error, reload } = useFetch("/seller/reviews", { auth: true, params: { page } });
  return (
    <div><PageHeader title="Product reviews" />
      {loading ? <div className="skeleton h-40" /> : error ? <ErrorBox error={error} onRetry={reload} /> : !data?.length ? <Empty title="No reviews yet" /> : <div className="space-y-3">{data.map((r) => <div key={r._id} className="card p-4"><div className="flex flex-wrap items-center justify-between gap-2"><b>{r.productName}</b><Stars value={r.rating} /></div><p className="mt-1 text-sm">{r.comment}</p><p className="mt-1 text-xs text-muted">{r.buyerName} · {dateText(r.createdAt)}</p></div>)}</div>}
      <Pagination pagination={pagination} onPage={setPage} />
    </div>
  );
}
