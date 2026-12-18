"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

const Ctx = createContext(null);
export const useShop = () => useContext(Ctx);

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/** Cart + compare live in the browser; the wishlist lives in the database (for logged-in users). */
export default function Providers({ children }) {
  const { data: session } = useSession();
  const [cart, setCart] = useState([]);
  const [compare, setCompare] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => { setCart(read("pm_cart", [])); setCompare(read("pm_compare", [])); setReady(true); }, []);
  useEffect(() => { if (ready) write("pm_cart", cart); }, [cart, ready]);
  useEffect(() => { if (ready) write("pm_compare", compare); }, [compare, ready]);

  const userId = session?.user?.id;
  useEffect(() => {
    if (!userId) { setWishlist([]); return; }
    api("/wishlist", { auth: true }).then((r) => setWishlist(r.ids || [])).catch(() => {});
  }, [userId]);

  // we only keep what the cart screen needs to draw; the server recalculates the real price at checkout
  const addToCart = useCallback((p) => setCart((c) => (c.some((x) => x._id === p._id) ? c : [...c, { _id: p._id, name: p.name, thumbnail: p.thumbnail, price: p.price, finalPrice: p.finalPrice, storeName: p.storeName, fileType: p.fileType }])), []);
  const removeFromCart = useCallback((id) => setCart((c) => c.filter((x) => x._id !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);
  const toggleCompare = useCallback((p) => {
    let msg = "";
    setCompare((c) => {
      if (c.some((x) => x._id === p._id)) return c.filter((x) => x._id !== p._id);
      if (c.length >= 3) { msg = "full"; return c; }
      return [...c, { _id: p._id, name: p.name, thumbnail: p.thumbnail }];
    });
    return msg;
  }, []);
  const toggleWish = useCallback(async (id) => {
    const has = wishlist.includes(id);
    setWishlist((w) => (has ? w.filter((x) => x !== id) : [...w, id])); // optimistic
    try { await api(`/wishlist/${id}`, { method: has ? "DELETE" : "POST", auth: true }); }
    catch (e) { setWishlist((w) => (has ? [...w, id] : w.filter((x) => x !== id))); throw e; }
    return !has;
  }, [wishlist]);

  return (
    <Ctx.Provider value={{ cart, addToCart, removeFromCart, clearCart, compare, toggleCompare, setCompare, wishlist, toggleWish, ready }}>
      {children}
      <Toaster position="top-center" toastOptions={{ style: { border: "1.5px solid #15131f", borderRadius: 12, fontWeight: 600, fontSize: 14 } }} />
    </Ctx.Provider>
  );
}
