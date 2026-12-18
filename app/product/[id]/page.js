import { notFound } from "next/navigation";
import { serverGet } from "@/lib/api";
import ProductView from "./ProductView";

export const dynamic = "force-dynamic";
export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = await serverGet(`/products/${id}`);
  return { title: p?.name || "Product" };
}
export default async function ProductPage({ params }) {
  const { id } = await params;
  const p = await serverGet(`/products/${id}`);
  if (!p) notFound();
  return <ProductView product={p} />;
}
