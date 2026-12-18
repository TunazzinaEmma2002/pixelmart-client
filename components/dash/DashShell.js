"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, ShoppingBag, Star, User, PlusSquare, Package, BarChart3, Wallet, Users, FileCheck2, CreditCard, Receipt, MessageSquareWarning, Tags, Menu, X } from "lucide-react";
import { useSession } from "@/lib/auth-client";

const NAV = {
  buyer: [["", "Overview", LayoutDashboard], ["purchases", "My purchases", ShoppingBag], ["reviews", "My reviews", Star], ["profile", "Profile", User]],
  seller: [["", "Overview", LayoutDashboard], ["add-product", "Add product", PlusSquare], ["products", "My products", Package], ["sales", "Sales", BarChart3], ["earnings", "Earnings", Wallet], ["reviews", "Reviews", Star], ["profile", "Profile", User]],
  admin: [["", "Overview", LayoutDashboard], ["users", "Users", Users], ["applications", "Seller applications", FileCheck2], ["products", "Products", Package], ["orders", "Orders", Receipt], ["payments", "Payments", CreditCard], ["reviews", "Reviews", MessageSquareWarning], ["categories", "Categories", Tags], ["profile", "Profile", User]],
};

/** Wraps a dashboard. A logged-in user is never sent to /login; a wrong role goes to /unauthorized. */
export default function DashShell({ role, children }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const user = session?.user;
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace(`/login?next=${encodeURIComponent(path)}`);
    else if (user.role !== role) router.replace("/unauthorized");
  }, [isPending, user, role, router, path]);

  if (isPending || !user || user.role !== role) return <div className="container-x py-10"><div className="grid gap-6 md:grid-cols-[230px_1fr]"><div className="skeleton h-72" /><div className="skeleton h-96" /></div></div>;
  const base = `/dashboard/${role}`;
  const links = (
    <nav className="space-y-1" aria-label="Dashboard">
      {NAV[role].map(([seg, label, I]) => { const href = seg ? `${base}/${seg}` : base; const on = seg ? path.startsWith(href) : path === base; return (
        <Link key={label} href={href} className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold ${on ? "bg-solid text-white" : "hover:bg-indigo-soft"}`}><I size={16} />{label}</Link>); })}
    </nav>
  );
  return (
    <div className="container-x py-6">
      <div className="mb-4 flex items-center justify-between md:hidden"><span className="chip capitalize bg-lime/60">{role} dashboard</span><button className="btn btn-ghost btn-sm" onClick={() => setOpen(!open)} aria-label="Dashboard menu">{open ? <X size={16} /> : <Menu size={16} />}Menu</button></div>
      {open && <div className="card mb-4 p-3 md:hidden">{links}</div>}
      <div className="grid gap-6 md:grid-cols-[230px_1fr]">
        <aside className="hidden md:block"><div className="card sticky top-20 p-3"><p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-wider text-muted">{role} panel</p>{links}</div></aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
