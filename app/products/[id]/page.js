
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import ProductImage from "@/components/ProductImage";
import { getProduct } from "@/lib/products";
import { useStore } from "@/components/StoreProvider";

export default function ProductDetail() {
  const { id } = useParams();
  const p = getProduct(id);

  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(p.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  if (!p) {
    return (
      <div className="container product-not-found">
        <div className="not-found-icon">📦</div>
        <h2>Product Not Found</h2>
        <p>Sorry, this product is currently unavailable.</p>
        <Link href="/products" className="product-main-btn">
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container product-detail-page">

      {/* Breadcrumb */}

      <div className="product-breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Products</Link>
        <span>/</span>
        <span>{p.name}</span>
      </div>

      {/* Product Details */}

      <div className="product-detail-card">

        {/* Product Image */}

        <div className="product-detail-image">
          <div className="product-image-badge">
            ✨ Premium Quality
          </div>

          <div className="product-image-inner">
            <ProductImage src={p.image} alt={p.name} />
          </div>

          <div className="image-bottom-label">
            <span>✓</span> Quality You Can Trust
          </div>
        </div>

        {/* Product Information */}

        <div className="product-detail-info">

          <span className="product-category-badge">
            {p.category}
          </span>

          <h1>{p.name}</h1>

          <div className="product-rating">
            <span>★★★★★</span>
            <small>Premium Selection</small>
          </div>

          <div className="product-price-box">
            <span className="price-label">Our Price</span>
            <div className="product-detail-price">
              <span>৳</span> {p.price}
            </div>
            <span className="price-availability">
              <span></span> Available for Order
            </span>
          </div>

          <div className="product-description">
            <h3>Product Description</h3>
            <p>{p.details}</p>
          </div>

          {/* Benefits */}

          <div className="product-benefits">
            <div>
              <span>🚚</span>
              <div>
                <b>Fast Delivery</b>
                <small>Delivery Across Bangladesh</small>
              </div>
            </div>

            <div>
              <span>💳</span>
              <div>
                <b>Cash On Delivery</b>
                <small>Pay When You Receive</small>
              </div>
            </div>

            <div>
              <span>⭐</span>
              <div>
                <b>Quality Product</b>
                <small>Shop With Confidence</small>
              </div>
            </div>
          </div>

          {/* Action Buttons */}

          <div className="product-detail-actions">

            <button
              className="product-add-btn"
              onClick={handleAddToCart}
            >
              {added ? "✓ Added to Cart" : "🛒 Add to Cart"}
            </button>

            <Link
              href={`/buy-now?id=${p.id}`}
              className="product-buy-btn"
            >
              ⚡ Buy Now
            </Link>

          </div>

          {added && (
            <div className="product-success">
              <span>✓</span>

              <div>
                <b>Successfully Added to Cart!</b>
                <p>Your product has been saved to your cart.</p>
                <Link href="/dashboard">
                  View Your Cart →
                </Link>
              </div>
            </div>
          )}

          <div className="product-footer-note">
            🔒 Safe & Easy Shopping Experience
          </div>

        </div>
      </div>

      {/* Bottom Information */}

      <section className="product-bottom-info">
        <div>
          <span>💚</span>
          <h3>Premium Experience</h3>
          <p>Discover products selected for your lifestyle.</p>
        </div>

        <div>
          <span>📦</span>
          <h3>Easy Ordering</h3>
          <p>Order your favorite products in just a few clicks.</p>
        </div>

        <div>
          <span>🤝</span>
          <h3>Customer Care</h3>
          <p>We are committed to a better shopping experience.</p>
        </div>
      </section>

      <div className="product-back-bottom">
        <Link href="/products">
          ← Continue Shopping
        </Link>
      </div>

    </div>
  );
}
