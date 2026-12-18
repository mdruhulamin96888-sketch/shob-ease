"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "./StoreProvider";

export default function Navbar() {
  const path = usePathname();
  const { user, cart, signOut } = useStore();
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const cls = (p) => (p === "/" ? path === "/" : path.startsWith(p)) ? "active" : "";
  return (
    <header className="nav">
      <Link href="/" className="logo">🛍️ ShopEase</Link>
      <nav className="links">
        <Link href="/" className={cls("/")}>Home</Link>
        <Link href="/products" className={cls("/products")}>Products</Link>
        <Link href="/dashboard" className={cls("/dashboard")}>Dashboard{count > 0 && <span className="badge">{count}</span>}</Link>
      </nav>
      {user ? (
        <div className="userbox"><span>👤 {user.name}</span><button className="btn outline" onClick={signOut}>Sign out</button></div>
      ) : (
        <Link href="/sign-in" className="btn">Sign in</Link>
      )}
    </header>
  );
}
