"use client";
import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null);
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);     // [{id, qty}]
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setCart(load("cart", [])); setOrders(load("orders", [])); setUser(load("user", null)); setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("orders", JSON.stringify(orders)); }, [orders, ready]);
  useEffect(() => { if (ready) localStorage.setItem("user", JSON.stringify(user)); }, [user, ready]);

  const addToCart = (id) => setCart((c) => c.find((i) => i.id === id) ? c.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i) : [...c, { id, qty: 1 }]);
  const changeQty = (id, d) => setCart((c) => c.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i));
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const placeOrder = (items, info, fromCart) => {
    const order = { orderId: "ORD-" + Date.now(), date: new Date().toLocaleString(), items, ...info };
    setOrders((o) => [order, ...o]);
    if (fromCart) setCart([]);
    return order;
  };
  const signIn = (u) => setUser(u);
  const signOut = () => setUser(null);

  return <Ctx.Provider value={{ ready, cart, orders, user, addToCart, changeQty, removeFromCart, placeOrder, signIn, signOut }}>{children}</Ctx.Provider>;
}
export const useStore = () => useContext(Ctx);
