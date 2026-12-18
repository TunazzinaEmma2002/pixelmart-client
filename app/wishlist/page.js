"use client";
import Link from "next/link";
import { useFetch } from "@/lib/useFetch";
import { useShop } from "@/components/Providers";
import ProductCard from "@/components/ProductCard";
import { CardGridSkeleton, Empty, ErrorBox, PageHeader } from "@/components/ui";

export default function Wishlist() {
  const { wishlist } = useShop();
  const { data, loading, error, reload } = useFetch("/wishlist", { auth: true });
  const items = (data || []).filter((p) => wishlist.includes(String(p._id)) || !wishlist.length);
  return (
    <div className="container-x py-10"><PageHeader title="My wishlist" text="Products you saved for later" />
      {loading ? <CardGridSkeleton n={4} /> : error ? <ErrorBox error={error} onRetry={reload} /> : !items.length ? <Empty title="No saved products" text="Tap the heart on any product to save it."><Link href="/explore" className="btn btn-primary mt-3">Explore</Link></Empty> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map((p) => <ProductCard key={p._id} p={p} />)}</div>}
    </div>
  );
}
