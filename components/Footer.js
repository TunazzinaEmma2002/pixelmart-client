import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";

const XLogo = (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden {...p}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
const Fb = (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden {...p}><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z" /></svg>;
const In = (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden {...p}><path d="M6.9 9H3.6v11h3.3zM5.3 3.5a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM20.4 20v-6c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5 1-2.9 1.6V9h-3.3v11h3.3v-6c0-.3 0-.6.1-.8.3-.6.9-1.3 1.9-1.3 1.3 0 1.8 1 1.8 2.5V20z" /></svg>;
const Gh = (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden {...p}><path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0012 2z" /></svg>;

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-[#05030c] text-white">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo className="text-white" light />
          <p className="mt-3 text-sm text-white/70">A friendly marketplace for UI kits, fonts, e-books, templates and more. Secure payment, instant private downloads.</p>
          <div className="mt-4 flex gap-2">
            {[["X (Twitter)", XLogo, "https://x.com"], ["Facebook", Fb, "https://facebook.com"], ["LinkedIn", In, "https://linkedin.com"], ["GitHub", Gh, "https://github.com/TunazzinaEmma2002"]].map(([l, I, h]) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="grid h-9 w-9 place-items-center rounded-lg border border-white/20 hover:bg-lime hover:text-black transition"><I /></a>
            ))}
          </div>
        </div>
        <FooterCol title="Marketplace" items={[["Explore", "/explore"], ["Become a Seller", "/become-a-seller"], ["Compare", "/compare"], ["Wishlist", "/wishlist"]]} />
        <FooterCol title="Company" items={[["About", "/about"], ["Contact", "/contact"], ["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"]]} />
        <div>
          <h4 className="font-display font-bold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0" />support@pixelmart.com</li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0" />+880 1919 176131</li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" />Dhaka, Bangladesh</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-4 text-xs text-white/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} PixelMart. All rights reserved.</p>
          <p><Link href="/privacy" className="hover:text-white">Privacy</Link> · <Link href="/terms" className="hover:text-white">Terms</Link></p>
        </div>
      </div>
    </footer>
  );
}
const FooterCol = ({ title, items }) => (
  <div>
    <h4 className="font-display font-bold mb-3">{title}</h4>
    <ul className="space-y-2 text-sm text-white/70">{items.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-lime">{l}</Link></li>)}</ul>
  </div>
);
