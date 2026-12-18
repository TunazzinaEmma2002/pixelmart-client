"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Heart, LayoutDashboard, LogOut, Menu, ShoppingCart, User, X, GitCompare } from "lucide-react";
import toast from "react-hot-toast";
import Logo from "./Logo";
import { signOut, useSession } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { useShop } from "./Providers";

const links = [{ href: "/", label: "Home" }, { href: "/explore", label: "Explore" }, { href: "/become-a-seller", label: "Become a Seller" }, { href: "/about", label: "About" }];

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { cart, compare } = useShop();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const ref = useRef(null);
  const user = session?.user;

  useEffect(() => { setOpen(false); setMenu(false); }, [path]);
  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setMenu(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  async function logout() {
    await signOut();
    clearToken();
    toast.success("Logged out");
    router.push("/");
    router.refresh();
  }
  const active = (h) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="container-x flex h-16 items-center gap-4">
        <Logo />
        <nav className="hidden md:flex items-center gap-1 ml-4" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${active(l.href) ? "bg-solid text-white" : "hover:bg-indigo-soft"}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <Link href="/compare" className="btn btn-ghost btn-sm relative hidden sm:inline-flex" aria-label="Compare products"><GitCompare size={16} />{compare.length > 0 && <Badge n={compare.length} />}</Link>
          <Link href="/wishlist" className="btn btn-ghost btn-sm hidden sm:inline-flex" aria-label="Wishlist"><Heart size={16} /></Link>
          <Link href="/cart" className="btn btn-ghost btn-sm relative" aria-label="Cart"><ShoppingCart size={16} />{cart.length > 0 && <Badge n={cart.length} />}</Link>
          {isPending ? <div className="skeleton h-9 w-24" /> : user ? (
            <div className="relative" ref={ref}>
              <button onClick={() => setMenu((m) => !m)} className="flex items-center gap-2 rounded-full border-[1.5px] border-line bg-card p-1 pr-3 hover:border-edge" aria-haspopup="menu" aria-expanded={menu}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={user.image || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(user.name)}`} alt="" className="h-7 w-7 rounded-full object-cover bg-indigo-soft" />
                <span className="hidden sm:block text-sm font-semibold max-w-24 truncate">{user.name.split(" ")[0]}</span>
              </button>
              {menu && (
                <div role="menu" className="absolute right-0 mt-2 w-56 card p-2 shadow-pixel z-50">
                  <div className="px-3 py-2 border-b border-line mb-1">
                    <p className="text-sm font-bold truncate">{user.name}</p>
                    <p className="text-xs text-muted truncate">{user.email}</p>
                    <span className="chip mt-1 capitalize bg-lime/60">{user.role || "buyer"}</span>
                  </div>
                  <Link role="menuitem" href={`/dashboard/${user.role || "buyer"}`} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-indigo-soft"><LayoutDashboard size={15} />Dashboard</Link>
                  <Link role="menuitem" href="/profile" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-indigo-soft"><User size={15} />My profile</Link>
                  <button role="menuitem" onClick={logout} className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-coral hover:bg-coral/10"><LogOut size={15} />Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm hidden sm:inline-flex">Register</Link>
            </>
          )}
          <button className="md:hidden btn btn-ghost btn-sm" onClick={() => setOpen((o) => !o)} aria-label="Menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-line bg-paper px-4 py-3 flex flex-col gap-1" aria-label="Mobile">
          {links.map((l) => <Link key={l.href} href={l.href} className={`px-3 py-2 rounded-lg font-semibold ${active(l.href) ? "bg-solid text-white" : "hover:bg-indigo-soft"}`}>{l.label}</Link>)}
          <Link href="/wishlist" className="px-3 py-2 rounded-lg font-semibold hover:bg-indigo-soft">Wishlist</Link>
          <Link href="/compare" className="px-3 py-2 rounded-lg font-semibold hover:bg-indigo-soft">Compare</Link>
          {!user && !isPending && <Link href="/register" className="btn btn-primary mt-1">Register</Link>}
        </nav>
      )}
    </header>
  );
}
const Badge = ({ n }) => <span className="absolute -top-1.5 -right-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-coral px-1 text-[10px] font-bold text-white">{n}</span>;
