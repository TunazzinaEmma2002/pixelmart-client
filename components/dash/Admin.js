"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { useFetch } from "@/lib/useFetch";
import { api } from "@/lib/api";
import { Empty, ErrorBox, PageHeader, Pagination } from "../ui";
import { Stat, Panel, BarChartBox, LineChartBox, PieBox, StatusChip, Table, Filters, useDebounced } from "./kit";
import { money, dateText } from "@/lib/utils";
import { useSession } from "@/lib/auth-client";

const ask = (title, placeholder = "Write a reason") => Swal.fire({ title, input: "textarea", inputPlaceholder: placeholder, showCancelButton: true, confirmButtonColor: "#5b4bff", inputValidator: (v) => (!v || v.trim().length < 5 ? "Please write at least 5 characters" : undefined) });
const confirm = (title, text) => Swal.fire({ title, text, icon: "question", showCancelButton: true, confirmButtonColor: "#5b4bff" }).then((r) => r.isConfirmed);
const act = async (fn, reload) => { try { const r = await fn(); toast.success(r?.message || "Done"); reload(); } catch (e) { toast.error(e.message); } };
const List = ({ s, children }) => s.loading ? <div className="skeleton h-60" /> : s.error ? <ErrorBox error={s.error} onRetry={s.reload} /> : children;

export function AdminOverview() {
  const { data: d, loading, error, reload } = useFetch("/admin/overview", { auth: true });
  if (loading) return <div className="skeleton h-96" />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;
  return (
    <div className="space-y-6"><PageHeader title="Admin overview" text="Everything on PixelMart, from real database numbers" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Stat label="Users" value={d.totalUsers} sub={`${d.totalBuyers} buyers · ${d.totalSellers} sellers · ${d.totalAdmins} admins`} /><Stat label="Products" value={d.totalProducts} sub={`${d.approvedProducts} live`} /><Stat label="Pending approvals" value={d.pendingApprovals} tone="bg-amber-50" sub={`${d.pendingSellerApplications} seller applications`} /><Stat label="Paid orders" value={d.paidOrders} sub={`${d.totalOrders} total`} /><Stat label="Verified revenue" value={money(d.verifiedGrossRevenue)} tone="bg-lime/40" /></div>
      <div className="grid gap-6 xl:grid-cols-2"><Panel title="Monthly revenue"><LineChartBox data={d.monthlySales} series={[{ key: "revenue", name: "Revenue (BDT)" }]} /></Panel><Panel title="New users per month"><BarChartBox data={d.registrations} series={[{ key: "users", name: "Users" }]} /></Panel></div>
      <div className="grid gap-6 xl:grid-cols-2"><Panel title="Products by category">{d.categoryDistribution?.length ? <PieBox data={d.categoryDistribution} /> : <Empty />}</Panel>
        <Panel title="Top products"><ul className="divide-y divide-line text-sm">{d.topProducts?.map((p) => <li key={p._id} className="flex justify-between py-2"><span className="font-bold">{p.name}</span><span>{p.totalSales} sales</span></li>)}</ul></Panel></div>
      <Panel title="Recent orders"><Table empty="No orders" rows={d.recentOrders || []} cols={[{ h: "Order", r: (o) => o.orderNo }, { h: "Buyer", r: (o) => o.buyerEmail }, { h: "Total", r: (o) => money(o.total) }, { h: "Status", r: (o) => <StatusChip s={o.paymentStatus} /> }]} /></Panel>
    </div>
  );
}

export function AdminUsers() {
  const { data: me } = useSession();
  const [page, setPage] = useState(1), [role, setRole] = useState("all"), [status, setStatus] = useState("all"), [q, setQ] = useState("");
  const dq = useDebounced(q);
  const s = useFetch("/admin/users", { auth: true, params: { page, role, status, q: dq } });
  const changeRole = (u, r) => act(async () => { if (!(await confirm(`Make ${u.name} a ${r}?`))) throw new Error("Cancelled"); return api(`/admin/users/${u._id}/role`, { method: "PATCH", auth: true, body: { role: r } }); }, s.reload);
  const block = (u) => act(async () => { const to = u.status === "blocked" ? "active" : "blocked"; if (!(await confirm(`${to === "blocked" ? "Block" : "Unblock"} ${u.name}?`))) throw new Error("Cancelled"); return api(`/admin/users/${u._id}/status`, { method: "PATCH", auth: true, body: { status: to } }); }, s.reload);
  return (
    <div><PageHeader title="Users" />
      <Filters q={q} onQ={(v) => { setQ(v); setPage(1); }} placeholder="Search name or email"><select className="input w-36" value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} aria-label="Role">{["all", "buyer", "seller", "admin"].map((r) => <option key={r}>{r}</option>)}</select><select className="input w-36" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">{["all", "active", "blocked"].map((r) => <option key={r}>{r}</option>)}</select></Filters>
      <List s={s}><Table empty="No users" rows={s.data || []} cols={[
        { h: "User", r: (u) => <div className="flex items-center gap-2">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={u.image || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(u.name)}`} alt="" className="h-8 w-8 rounded-full object-cover" /><div><p className="font-bold">{u.name}</p><p className="text-xs text-muted">{u.email}</p></div></div> },
        { h: "Role", r: (u) => <select className="input !w-28 !py-1 text-xs" value={u.role} disabled={String(u._id) === me?.user?.id} onChange={(e) => changeRole(u, e.target.value)} aria-label="Change role">{["buyer", "seller", "admin"].map((r) => <option key={r}>{r}</option>)}</select> },
        { h: "Status", r: (u) => <StatusChip s={u.status || "active"} /> }, { h: "Joined", r: (u) => dateText(u.createdAt) },
        { h: "Action", r: (u) => <button className={`btn btn-sm ${u.status === "blocked" ? "btn-ghost" : "btn-danger"}`} disabled={String(u._id) === me?.user?.id} onClick={() => block(u)}>{u.status === "blocked" ? "Unblock" : "Block"}</button> },
      ]} /></List>
      <Pagination pagination={s.pagination} onPage={setPage} />
    </div>
  );
}

export function AdminApplications() {
  const [page, setPage] = useState(1), [status, setStatus] = useState("pending");
  const s = useFetch("/admin/seller-applications", { auth: true, params: { page, status } });
  async function decide(u, decision) {
    let note = "";
    if (decision === "reject") { const r = await ask("Reject application", "Reason for the applicant"); if (!r.isConfirmed) return; note = r.value; }
    else if (!(await confirm(`Approve ${u.name} as a seller?`))) return;
    act(() => api(`/admin/seller-applications/${u._id}`, { method: "PATCH", auth: true, body: { decision, note } }), s.reload);
  }
  return (
    <div><PageHeader title="Seller applications"><select className="input w-40" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">{["pending", "approved", "rejected", "all"].map((r) => <option key={r}>{r}</option>)}</select></PageHeader>
      <List s={s}>{!s.data?.length ? <Empty title="No applications" /> : <div className="space-y-3">{s.data.map((u) => { const a = u.sellerApplication; return (
        <div key={u._id} className="card p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-bold">{a.storeName} <StatusChip s={a.status} /></p><p className="text-sm text-muted">{u.name} · {u.email} · {a.phone}</p><p className="mt-2 max-w-2xl text-sm">{a.storeDescription}</p><p className="mt-1 text-xs text-muted">Experience: {a.experience} · Types: {a.productTypes?.join(", ")} {a.portfolioUrl && <>· <a className="text-indigo underline" href={a.portfolioUrl} target="_blank" rel="noreferrer">Portfolio</a></>}</p>{a.status === "rejected" && <p className="mt-1 text-xs text-coral">Rejected: {a.reviewNote}</p>}</div>
          {a.status === "pending" && <div className="flex gap-2"><button className="btn btn-primary btn-sm" onClick={() => decide(u, "approve")}>Approve</button><button className="btn btn-danger btn-sm" onClick={() => decide(u, "reject")}>Reject</button></div>}</div></div>); })}</div>}</List>
      <Pagination pagination={s.pagination} onPage={setPage} />
    </div>
  );
}

export function AdminProducts() {
  const [page, setPage] = useState(1), [status, setStatus] = useState("pending"), [q, setQ] = useState("");
  const dq = useDebounced(q);
  const s = useFetch("/admin/products", { auth: true, params: { page, status, q: dq } });
  const set = (p, st, reason) => act(() => api(`/admin/products/${p._id}/status`, { method: "PATCH", auth: true, body: { status: st, reason } }), s.reload);
  async function reject(p) { const r = await ask("Reject product", "Tell the seller what to fix"); if (r.isConfirmed) set(p, "rejected", r.value); }
  async function del(p) { if (await confirm(`Delete "${p.name}" forever?`, "The file and product will be removed.")) act(() => api(`/admin/products/${p._id}`, { method: "DELETE", auth: true }), s.reload); }
  return (
    <div><PageHeader title="Products" text="Approve, reject, archive or delete" />
      <Filters q={q} onQ={(v) => { setQ(v); setPage(1); }} placeholder="Search products"><select className="input w-40" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">{["all", "pending", "approved", "rejected", "archived"].map((r) => <option key={r}>{r}</option>)}</select></Filters>
      <List s={s}><Table empty="No products" rows={s.data || []} cols={[
        { h: "Product", r: (p) => <div className="flex items-center gap-3">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.thumbnail} alt="" className="h-10 w-14 rounded object-cover" /><div><p className="font-bold">{p.name}</p><p className="text-xs text-muted">{p.storeName} · {p.categoryName}</p></div></div> },
        { h: "Price", r: (p) => money(p.finalPrice) }, { h: "Status", r: (p) => <StatusChip s={p.status} /> },
        { h: "Actions", r: (p) => <div className="flex flex-wrap gap-1.5">{p.status !== "approved" && <button className="btn btn-primary btn-sm" onClick={() => set(p, "approved")}>Approve</button>}{p.status !== "rejected" && <button className="btn btn-ghost btn-sm" onClick={() => reject(p)}>Reject</button>}{p.status === "approved" && <button className="btn btn-ghost btn-sm" onClick={() => set(p, "archived")}>Archive</button>}<button className="btn btn-danger btn-sm" onClick={() => del(p)}>Delete</button></div> },
      ]} /></List>
      <Pagination pagination={s.pagination} onPage={setPage} />
    </div>
  );
}

export function AdminOrders() {
  const [page, setPage] = useState(1), [status, setStatus] = useState("all"), [q, setQ] = useState("");
  const dq = useDebounced(q);
  const s = useFetch("/admin/orders", { auth: true, params: { page, status, q: dq } });
  return (
    <div><PageHeader title="Orders" />
      <Filters q={q} onQ={(v) => { setQ(v); setPage(1); }} placeholder="Order ID or buyer email"><select className="input w-40" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">{["all", "paid", "unpaid", "failed"].map((r) => <option key={r}>{r}</option>)}</select></Filters>
      <List s={s}><Table empty="No orders" rows={s.data || []} cols={[{ h: "Order", r: (o) => <b>{o.orderNo}</b> }, { h: "Buyer", r: (o) => o.buyerEmail }, { h: "Items", r: (o) => o.items?.map((i) => i.name).join(", ") }, { h: "Total", r: (o) => money(o.total) }, { h: "Date", r: (o) => dateText(o.createdAt) }, { h: "Payment", r: (o) => <StatusChip s={o.paymentStatus} /> }]} /></List>
      <Pagination pagination={s.pagination} onPage={setPage} />
    </div>
  );
}

export function AdminPayments() {
  const [page, setPage] = useState(1), [status, setStatus] = useState("all"), [q, setQ] = useState("");
  const dq = useDebounced(q);
  const s = useFetch("/admin/payments", { auth: true, params: { page, status, q: dq } });
  return (
    <div><PageHeader title="Payments" text="Verified through the SSLCommerz validator" />
      <Filters q={q} onQ={(v) => { setQ(v); setPage(1); }} placeholder="Transaction ID"><select className="input w-40" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">{["all", "paid", "initiated", "failed", "cancelled"].map((r) => <option key={r}>{r}</option>)}</select></Filters>
      <List s={s}><Table empty="No payments" rows={s.data || []} cols={[{ h: "Transaction", r: (p) => <code className="text-xs">{p.tranId}</code> }, { h: "Buyer", r: (p) => p.buyerEmail }, { h: "Amount", r: (p) => money(p.amount) }, { h: "Gateway", r: (p) => p.gateway }, { h: "Date", r: (p) => dateText(p.createdAt) }, { h: "Status", r: (p) => <StatusChip s={p.status} /> }]} /></List>
      <Pagination pagination={s.pagination} onPage={setPage} />
    </div>
  );
}

export function AdminReviews() {
  const [page, setPage] = useState(1), [status, setStatus] = useState("published");
  const s = useFetch("/admin/reviews", { auth: true, params: { page, status } });
  async function remove(r) { const x = await ask("Remove this review", "Moderation reason"); if (x.isConfirmed) act(() => api(`/admin/reviews/${r._id}`, { method: "DELETE", auth: true, body: { reason: x.value } }), s.reload); }
  return (
    <div><PageHeader title="Reviews"><select className="input w-40" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">{["published", "removed", "all"].map((r) => <option key={r}>{r}</option>)}</select></PageHeader>
      <List s={s}>{!s.data?.length ? <Empty title="No reviews" /> : <div className="space-y-3">{s.data.map((r) => <div key={r._id} className="card flex flex-wrap items-start justify-between gap-3 p-4"><div><p className="font-bold">{r.productName} <StatusChip s={r.status} /></p><p className="text-sm">{"★".repeat(r.rating)} {r.comment}</p><p className="text-xs text-muted">{r.buyerName} · {dateText(r.createdAt)}</p>{r.removalReason && <p className="text-xs text-coral">Removed: {r.removalReason}</p>}</div>{r.status === "published" && <button className="btn btn-danger btn-sm" onClick={() => remove(r)}>Remove</button>}</div>)}</div>}</List>
      <Pagination pagination={s.pagination} onPage={setPage} />
    </div>
  );
}

export function AdminCategories() {
  const s = useFetch("/admin/categories", { auth: true });
  const [name, setName] = useState("");
  async function add(e) { e.preventDefault(); act(async () => { const r = await api("/admin/categories", { method: "POST", auth: true, body: { name } }); setName(""); return { message: "Category added" }; }, s.reload); }
  const toggle = (c) => act(() => api(`/admin/categories/${c._id}`, { method: "PATCH", auth: true, body: { active: !c.active } }), s.reload);
  return (
    <div><PageHeader title="Categories" />
      <form onSubmit={add} className="mb-4 flex max-w-md gap-2"><input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="New category name" required minLength={2} aria-label="Category name" /><button className="btn btn-primary">Add</button></form>
      <List s={s}><Table empty="No categories" rows={s.data || []} cols={[{ h: "Name", r: (c) => <b>{c.name}</b> }, { h: "Slug", r: (c) => c.slug }, { h: "Status", r: (c) => <StatusChip s={c.active ? "active" : "archived"} /> }, { h: "Action", r: (c) => <button className="btn btn-ghost btn-sm" onClick={() => toggle(c)}>{c.active ? "Hide" : "Show"}</button> }]} /></List>
    </div>
  );
}
