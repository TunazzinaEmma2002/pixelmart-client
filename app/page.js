import { serverGet } from "@/lib/api";
import { Marquee, Hero, Grid, Head, Creators, Why, Reviews, Categories, CtaBand, Steps, AiRecommend } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [stats, featured, trending, creators, reviews, cats] = await Promise.all([
    serverGet("/stats/public"), serverGet("/products/featured", {}, []), serverGet("/products/trending", {}, []),
    serverGet("/sellers/featured", {}, []), serverGet("/reviews/latest", {}, []), serverGet("/categories", {}, []),
  ]);
  return (
    <>
      <Hero stats={stats} />
      <Marquee items={["UI Kits", "Fonts", "E-books", "Templates", "Icons", "Presentations", "Audio", "Photos"]} />
      <div className="container-x space-y-20 py-16">
        {cats.length > 0 && <section><Head title="Browse by category" /><Categories cats={cats} /></section>}
        <section><Head title="Featured products" text="Hand-picked by our team" href="/explore" /><Grid items={featured.slice(0, 6)} />{!featured.length && <p className="text-muted">Products will appear here soon.</p>}</section>
        <section><Head title="Trending now" text="Most downloaded this season" href="/explore?sort=popular" /><Grid items={trending.slice(0, 4)} /></section>
        <section><AiRecommend /></section>
        <section><Head title="Featured creators" text="Independent makers behind the assets" /><Creators creators={creators} /></section>
        <section><Head title="How it works" /><Steps /></section>
        <section><Head title="Why choose PixelMart" /><Why /></section>
        <section><Head title="What buyers say" text="Real reviews from verified purchases" /><Reviews reviews={reviews} /></section>
        <section><CtaBand /></section>
      </div>
    </>
  );
}
