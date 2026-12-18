
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { getProduct } from "@/lib/products";
import { useStore } from "@/components/StoreProvider";

function BuyNow() {
  const sp = useSearchParams();
  const router = useRouter();
  const { cart, user, placeOrder } = useStore();

  const [f, setF] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
  });

  const [err, setErr] = useState("");

  const fromCart = sp.get("cart") === "1";

  const items = (
    fromCart
      ? cart
      : sp.get("id")
      ? [{ id: sp.get("id"), qty: 1 }]
      : []
  )
    .map((i) => ({ ...i, p: getProduct(i.id) }))
    .filter((i) => i.p);

  const total = items.reduce(
    (s, i) => s + i.p.price * i.qty,
    0
  );

  const set = (k) => (e) =>
    setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setErr("");

    if (!/^\S+@\S+\.\S+$/.test(f.email)) {
      return setErr("Please enter a valid email address.");
    }

    if (!/^(\+?88)?01[3-9]\d{8}$/.test(
      f.phone.replace(/\s|-/g, "")
    )) {
      return setErr(
        "Please enter a valid Bangladesh mobile number (01XXXXXXXXX)."
      );
    }

    if (!f.name.trim() || !f.address.trim()) {
      return setErr("Please fill in all required fields.");
    }

    if (items.length === 0) {
      return setErr("No products available to order.");
    }

    placeOrder(
      items.map((i) => ({
        id: i.id,
        name: i.p.name,
        price: i.p.price,
        qty: i.qty,
      })),
      { ...f, total },
      fromCart
    );

    router.push("/dashboard");
  };

  if (items.length === 0) {
    return (
      <div className="container checkout-empty">
        <div className="empty-icon">🛒</div>
        <h2>Your Cart Is Empty</h2>
        <p>Looks like you haven't selected any products yet.</p>
        <Link href="/products" className="checkout-btn">
          Browse Products →
        </Link>
      </div>
    );
  }

  return (
    <div className="container checkout-page">
      <div className="checkout-heading">
        <span className="checkout-badge">
          🔒 SECURE CHECKOUT
        </span>

        <h1>Complete Your Order</h1>

        <p>
          You're just one step away from your favorite products.
        </p>
      </div>

      <div className="checkout-layout">
        {/* Customer Information */}

        <section className="checkout-card">
          <div className="checkout-card-heading">
            <div className="checkout-heading-icon">📦</div>

            <div>
              <h2>Delivery Information</h2>
              <p>Enter your details for successful delivery.</p>
            </div>
          </div>

          <form onSubmit={submit} className="checkout-form">
            <label>
              Full Name
              <input
                type="text"
                placeholder="Enter your full name"
                value={f.name}
                onChange={set("name")}
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                placeholder="Enter your email address"
                value={f.email}
                onChange={set("email")}
                required
              />
            </label>

            <label>
              Mobile Number
              <input
                type="tel"
                placeholder="01XXXXXXXXX"
                value={f.phone}
                onChange={set("phone")}
                required
              />
              <small>
                Enter your Bangladesh mobile number.
              </small>
            </label>

            <label>
              Delivery Address
              <textarea
                rows={4}
                placeholder="House, Road, Area, City..."
                value={f.address}
                onChange={set("address")}
                required
              />
            </label>

            {err && (
              <p className="checkout-error">
                ⚠️ {err}
              </p>
            )}

            <button
              className="checkout-btn checkout-submit"
              type="submit"
            >
              Confirm Order <span>→</span>
            </button>

            <p className="checkout-secure-note">
              🔒 Your information is used for order delivery.
            </p>
          </form>
        </section>

        {/* Order Summary */}

        <aside className="checkout-card checkout-summary">
          <div className="checkout-card-heading">
            <div className="checkout-heading-icon">🛍️</div>

            <div>
              <h2>Order Summary</h2>
              <p>
                {items.length} {items.length === 1 ? "Item" : "Items"} in your order
              </p>
            </div>
          </div>

          <div className="checkout-items">
            {items.map((i) => (
              <div key={i.id} className="checkout-item">
                <div className="checkout-item-icon">🛒</div>

                <div className="checkout-item-details">
                  <b>{i.p.name}</b>
                  <span>Quantity: {i.qty}</span>
                  <span>৳ {i.p.price} each</span>
                </div>

                <strong>
                  ৳ {i.p.price * i.qty}
                </strong>
              </div>
            ))}
          </div>

          <div className="checkout-price-row">
            <span>Subtotal</span>
            <span>৳ {total}</span>
          </div>

          <div className="checkout-price-row">
            <span>Delivery Fee</span>
            <span className="checkout-free">Not included</span>
          </div>

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>৳ {total}</strong>
          </div>

          <div className="checkout-payment">
            <span>💵</span>

            <div>
              <b>Cash On Delivery</b>
              <p>Pay when your order arrives.</p>
            </div>
          </div>

          <div className="checkout-benefits">
            <p>✓ Quality Products</p>
            <p>✓ Secure Order Processing</p>
            <p>✓ Customer Support</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="container checkout-loading">
          Loading Checkout...
        </div>
      }
    >
      <BuyNow />
    </Suspense>
  );
}
