import Link from "next/link";
import { ShieldAlert } from "lucide-react";
export const metadata = { title: "Unauthorized" };
export default function Unauthorized() {
  return <div className="container-x grid min-h-[60vh] place-items-center text-center"><div><ShieldAlert className="mx-auto text-coral" size={56} /><h1 className="mt-3 text-4xl font-extrabold">Access denied</h1><p className="mt-2 text-muted">Your account does not have permission to open this page.</p><div className="mt-5 flex justify-center gap-2"><Link href="/" className="btn btn-primary">Go home</Link><Link href="/login" className="btn btn-ghost">Switch account</Link></div></div></div>;
}
