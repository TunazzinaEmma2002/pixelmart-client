import { notFound } from "next/navigation";
import { serverGet } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import { Empty } from "@/components/ui";

export const dynamic = "force-dynamic";
export default async function Creator({ params }) {
  const { id } = await params;
  const c = await serverGet(`/sellers/${id}`);
  if (!c) notFound();
  return (
    <div className="container-x py-10">
      <div className="card flex flex-wrap items-center gap-5 p-6">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={c.image || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(c.name)}`} alt="" className="h-20 w-20 rounded-2xl border-2 border-edge object-cover" />
        <div><h1 className="text-3xl font-extrabold">{c.storeName}</h1><p className="text-sm text-muted">by {c.name}</p><p className="mt-2 max-w-xl text-sm">{c.storeDescription || c.bio}</p></div></div>
      <h2 className="mb-4 mt-8 text-2xl font-extrabold">Products ({c.productCount})</h2>
      {c.products?.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{c.products.map((p) => <ProductCard key={p._id} p={p} />)}</div> : <Empty title="No products yet" />}
    </div>
  );
}
