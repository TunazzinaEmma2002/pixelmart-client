"use client";
import Link from "next/link";
import { X } from "lucide-react";
import { useFetch } from "@/lib/useFetch";
import { useShop } from "@/components/Providers";
import { Empty, PageHeader, Stars } from "@/components/ui";
import { money, bytes } from "@/lib/utils";

export default function Compare() {
  const { compare, toggleCompare } = useShop();
  const ids = compare.map((c) => c._id).join(",");
  const { data, loading } = useFetch("/products/compare", { params: { ids }, enabled: !!ids });
  const rows = [["Price", (p) => money(p.finalPrice)], ["Regular price", (p) => money(p.price)], ["Rating", (p) => <Stars key="s" value={p.avgRating} count={p.reviewCount} />], ["Category", (p) => p.categoryName], ["File type", (p) => p.fileType], ["File size", (p) => bytes(p.fileSizeBytes || 0)], ["Total sales", (p) => p.totalSales], ["Creator", (p) => p.storeName]];
  const list = (data || []).filter((p) => compare.some((c) => c._id === p._id));
  return (
    <div className="container-x py-10"><PageHeader title="Compare products" text="Side by side, up to 3 products" />
      {!compare.length ? <Empty title="Nothing to compare" text="Use the compare button on product cards to add up to 3 products."><Link href="/explore" className="btn btn-primary mt-3">Explore</Link></Empty> : loading ? <div className="skeleton h-72" /> : (
        <div className="card overflow-x-auto"><table className="w-full min-w-[640px] text-sm"><thead><tr><th className="w-36 p-4" />{list.map((p) => <th key={p._id} className="p-4 text-left align-top"><div className="relative"><button onClick={() => toggleCompare(p)} className="absolute right-0 top-0 rounded-full border border-line p-1" aria-label="Remove"><X size={12} /></button>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.thumbnail} alt="" className="mb-2 h-24 w-full rounded-lg object-cover" /><Link href={`/product/${p._id}`} className="font-display font-bold hover:text-indigo">{p.name}</Link></div></th>)}</tr></thead>
          <tbody>{rows.map(([l, f]) => <tr key={l} className="border-t border-line"><td className="p-4 font-semibold text-muted">{l}</td>{list.map((p) => <td key={p._id} className="p-4">{f(p)}</td>)}</tr>)}</tbody></table></div>)}
    </div>
  );
}
