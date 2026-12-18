import Link from "next/link";
import { Reveal } from "@/components/ui";
export const metadata = { title: "About" };
export default function About() {
  return (
    <div className="container-x py-14">
      <Reveal><h1 className="max-w-2xl text-4xl font-extrabold sm:text-5xl">A marketplace built for people who make things.</h1><p className="mt-4 max-w-2xl text-muted">PixelMart started as a small idea: Bangladeshi designers and developers deserve a simple place to sell digital work and get paid locally. Today it connects creators and buyers with secure SSLCommerz payments and private, instant downloads.</p></Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">{[["For buyers", "Find quality assets, pay safely and download instantly."], ["For sellers", "Open a store, upload files and keep 90% of every sale."], ["For everyone", "Admin-reviewed products and verified-purchase reviews."]].map(([t, d]) => <Reveal key={t}><div className="card p-6"><h3 className="font-display text-xl font-bold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></div></Reveal>)}</div>
      <Link href="/explore" className="btn btn-primary mt-8">Start exploring</Link>
    </div>
  );
}
