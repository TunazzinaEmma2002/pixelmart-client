"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { useFetch } from "@/lib/useFetch";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import { CardGridSkeleton, Empty, ErrorBox, Pagination, PageHeader } from "@/components/ui";
import { FILE_TYPES } from "@/lib/utils";

const SORTS = [["newest", "Recently added"], ["popular", "Best selling"], ["price_asc", "Price: low to high"], ["price_desc", "Price: high to low"]];

export default function ExploreClient() {
  const sp = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const [show, setShow] = useState(false);
  const get = (k, d = "") => sp.get(k) || d;
  const params = { q: get("q"), category: get("category"), minPrice: get("minPrice"), maxPrice: get("maxPrice"), rating: get("rating"), fileType: get("fileType"), sort: get("sort", "newest"), page: get("page", "1"), limit: 12 };
  const { data: products, pagination, loading, error, reload } = useFetch("/products", { params });
  const { data: cats } = useFetch("/categories");
  const [price, setPrice] = useState({ min: get("minPrice"), max: get("maxPrice") });

  function set(patch) {
    const n = new URLSearchParams(sp.toString());
    Object.entries(patch).forEach(([k, v]) => (v === "" || v == null ? n.delete(k) : n.set(k, v)));
    if (!("page" in patch)) n.delete("page");
    router.push(`${path}?${n.toString()}`, { scroll: false });
  }
  const active = ["q", "category", "minPrice", "maxPrice", "rating", "fileType"].filter((k) => get(k));

  const Filters = (
    <div className="space-y-6">
      <div><p className="label">Category</p><div className="flex flex-col gap-1">
        {[{ slug: "", name: "All categories" }, ...(cats || [])].map((c) => <button key={c.slug} onClick={() => set({ category: c.slug })} className={`rounded-lg px-3 py-1.5 text-left text-sm font-medium ${get("category") === c.slug ? "bg-solid text-white" : "hover:bg-indigo-soft"}`}>{c.name}</button>)}
      </div></div>
      <div><p className="label">Price (BDT)</p>
        <form onSubmit={(e) => { e.preventDefault(); set({ minPrice: price.min, maxPrice: price.max }); }} className="flex items-center gap-2">
          <input className="input" type="number" min="0" placeholder="Min" value={price.min} onChange={(e) => setPrice({ ...price, min: e.target.value })} aria-label="Minimum price" />
          <input className="input" type="number" min="0" placeholder="Max" value={price.max} onChange={(e) => setPrice({ ...price, max: e.target.value })} aria-label="Maximum price" />
          <button className="btn btn-ghost btn-sm">Go</button>
        </form></div>
      <div><p className="label">Minimum rating</p><div className="flex flex-wrap gap-1.5">
        {["", "4", "3", "2"].map((r) => <button key={r} onClick={() => set({ rating: r })} className={`chip ${get("rating") === r ? "!bg-solid !text-white" : ""}`}>{r ? `${r}★ & up` : "Any"}</button>)}
      </div></div>
      <div><p className="label">File type</p><div className="flex flex-wrap gap-1.5">
        {["", ...FILE_TYPES].map((t) => <button key={t} onClick={() => set({ fileType: t })} className={`chip ${get("fileType") === t ? "!bg-solid !text-white" : ""}`}>{t || "All"}</button>)}
      </div></div>
    </div>
  );

  return (
    <div className="container-x py-8">
      <PageHeader title="Explore products" text={pagination ? `${pagination.total} products found` : "Search, filter and sort"} />
      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <SearchBar key={get("q")} initial={get("q")} onSearch={(v) => set({ q: v })} className="flex-1" />
        <select className="input sm:w-52" value={get("sort", "newest")} onChange={(e) => set({ sort: e.target.value })} aria-label="Sort">{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        <button className="btn btn-ghost lg:hidden" onClick={() => setShow(true)}><SlidersHorizontal size={16} />Filters</button>
      </div>
      {active.length > 0 && <div className="mb-4 flex flex-wrap items-center gap-2">{active.map((k) => <button key={k} className="chip" onClick={() => set({ [k]: "" })}>{k}: {get(k)} <X size={12} /></button>)}<button className="text-xs font-semibold text-coral" onClick={() => router.push(path)}>Clear all</button></div>}
      <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
        <aside className="hidden lg:block"><div className="card sticky top-20 p-5">{Filters}</div></aside>
        {show && <div className="fixed inset-0 z-50 bg-black/60 lg:hidden" onClick={() => setShow(false)}><div className="ml-auto h-full w-80 max-w-full overflow-y-auto bg-paper p-5" onClick={(e) => e.stopPropagation()}><div className="mb-4 flex justify-between"><b>Filters</b><button onClick={() => setShow(false)} aria-label="Close"><X /></button></div>{Filters}</div></div>}
        <section>
          {loading ? <CardGridSkeleton n={6} /> : error ? <ErrorBox error={error} onRetry={reload} /> : !products?.length ? <Empty title="No products match" text="Try fewer filters or a different search word." /> : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{products.map((p) => <ProductCard key={p._id} p={p} />)}</div>
          )}
          <Pagination pagination={pagination} onPage={(n) => set({ page: String(n) })} />
        </section>
      </div>
    </div>
  );
}
