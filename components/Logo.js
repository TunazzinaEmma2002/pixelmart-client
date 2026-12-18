import Link from "next/link";

export default function Logo({ className = "", light = false }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 font-display text-xl font-extrabold ${className}`} aria-label="PixelMart home">
      <span className="grid grid-cols-2 gap-[2px] w-6 h-6" aria-hidden>
        <i className="bg-indigo rounded-[2px]" /><i className="bg-lime rounded-[2px] border border-edge/70" />
        <i className="bg-coral rounded-[2px]" /><i className={`${light ? "bg-card" : "bg-white"} rounded-[2px]`} />
      </span>
      <span>Pixel<span className="text-indigo">Mart</span></span>
    </Link>
  );
}
