"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const submit = (e) => { e.preventDefault(); toast.success("Thanks! We will reply within 24 hours."); setF({ name: "", email: "", message: "" }); };
  return (
    <div className="container-x grid gap-10 py-14 md:grid-cols-2">
      <div><h1 className="text-4xl font-extrabold">Say hello</h1><p className="mt-3 text-muted">Questions about an order, a product or becoming a seller? We are happy to help.</p>
        <ul className="mt-6 space-y-3 text-sm"><li className="flex gap-3"><Mail size={18} />support@pixelmart.com</li><li className="flex gap-3"><Phone size={18} />+880 1919 176131</li><li className="flex gap-3"><MapPin size={18} />Dhaka, Bangladesh</li></ul></div>
      <form onSubmit={submit} className="card space-y-3 p-6">
        <div><label className="label" htmlFor="n">Name</label><input id="n" required className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
        <div><label className="label" htmlFor="e">Email</label><input id="e" type="email" required className="input" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
        <div><label className="label" htmlFor="m">Message</label><textarea id="m" required rows={5} className="input" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></div>
        <button className="btn btn-primary">Send message</button>
      </form>
    </div>
  );
}
