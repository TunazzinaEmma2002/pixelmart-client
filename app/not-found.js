import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return <div className="container-x grid min-h-[60vh] place-items-center text-center"><div><p className="font-display text-8xl font-extrabold text-indigo">404</p><h1 className="mt-2 text-2xl font-extrabold">This pixel is missing</h1><p className="mt-2 text-muted">The page you are looking for does not exist or was moved.</p><Link href="/" className="btn btn-primary mt-5">Back to home</Link></div></div>;
}
