"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

/** Reusable search box. It sends the visitor to /explore?q=... (the server does the searching). */
export default function SearchBar({ initial = "", onSearch, placeholder = "Search UI kits, fonts, e-books…", size = "md", className = "" }) {
  const router = useRouter();
  const [q, setQ] = useState(initial);
  function submit(e) {
    e.preventDefault();
    const v = q.trim();
    if (onSearch) onSearch(v); else router.push(v ? `/explore?q=${encodeURIComponent(v)}` : "/explore");
  }
  return (
    <form onSubmit={submit} role="search" className={`flex items-center gap-2 rounded-2xl border-[1.5px] border-edge bg-card p-1.5 shadow-pixel-sm ${className}`}>
      <Search className="ml-2 shrink-0 text-muted" size={size === "lg" ? 20 : 17} />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label="Search products" className={`min-w-0 flex-1 bg-transparent outline-none ${size === "lg" ? "py-2 text-base" : "py-1.5 text-sm"}`} />
      <button className="btn btn-primary btn-sm" type="submit">Search</button>
    </form>
  );
}
