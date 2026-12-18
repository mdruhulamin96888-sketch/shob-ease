
"use client";

import Link from "next/link";
import { getProduct } from "@/lib/products";
import { useStore } from "@/components/StoreProvider";

export default function Dashboard() {
  const {
    ready,
    cart,
    orders,
    user,
    changeQty,
    removeFromCart,
  } = useStore();

  if (!ready)
    return <div className="container">Loading...</div>;

  const items = cart
    .map((i) => ({ ...i, p: getProduct(i.id) }))
    .filter((i) => i.p);

  const total = items.reduce(
    (s, i) => s + i.p.price * i.qty,
    0
  );

  return (
    <div className="container">
      <h1 className="pagetitle">Dashboard</h1>

      <p className="muted">
        {user ? (
          `Welcome, ${user.name} (${user.email})`
        ) : (
          <>
            You are not signed in.{" "}
            <Link href="/sign-in">
              <u>Sign In</u>
            </Link>
          </>
        )}
      </p>

      <section className="panel">
        <h2>🛒 My Cart ({items.length})</h2>

        {items.length === 0 ? (
          <p className="muted">
            Your cart is empty.{" "}
            <Link href="/products">
              <u>Browse Products</u>
            </Link>
          </p>
        ) : (
          <>
            {items.map((i) => (
              <div key={i.id} className="line cartrow">
                <Link href={`/products/${i.id}`}>
                  <b>{i.p.name}</b>
                </Link>

                <span className="qty">
                  <button onClick={() => changeQty(i.id, -1)}>
                    −
                  </button>

                  {i.qty}

                  <button onClick={() => changeQty(i.id, 1)}>
                    +
                  </button>
                </span>

                <b>৳ {i.p.price * i.qty}</b>

                <button
                  className="btn outline small"
                  onClick={() => removeFromCart(i.id)}
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="line total">
              <span>Total</span>
              <b>৳ {total}</b>
            </div>

            <Link href="/buy-now?cart=1" className="btn green">
              Checkout All · Buy Now
            </Link>
          </>
        )}
      </section>

      <section className="panel">
        <h2>📦 My Orders ({orders.length})</h2>

        {orders.length === 0 ? (
          <p className="muted">
            You haven't placed any orders yet.
          </p>
        ) : (
          orders.map((o) => (
            <div key={o.orderId} className="order">
              <div className="line">
                <b>{o.orderId}</b>
                <span className="muted">{o.date}</span>
              </div>

              {o.items.map((i) => (
                <div key={i.id} className="line">
                  <span>
                    {i.name} × {i.qty}
                  </span>
                  <span>৳ {i.price * i.qty}</span>
                </div>
              ))}

              <div className="line total">
                <span>Total</span>
                <b>৳ {o.total}</b>
              </div>

              <p className="muted small">
                👤 {o.name} · ✉️ {o.email} · 📞 {o.phone}
                <br />
                📍 {o.address}
              </p>

              <span className="status">Pending</span>
            </div>
          ))
        )}
      </section>
    </div>
  );
}