
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function Home() {
  const featured = [
    products[0],
    products[1],
    products[5],
    products[6],
  ].filter(Boolean);

  return (
    <>
      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-badge">
            ✨ WINTER COLLECTION 2026
          </span>

          <h1>
            Stay Warm.
            <br />
            <span>Stay Beautiful.</span>
          </h1>

          <p className="hero-description">
            Discover premium winter clothing and skincare
            essentials designed to keep you warm, comfortable,
            and confident all season long.
          </p>

          <div className="hero-actions">
            <Link href="/products" className="hero-btn primary">
              Shop Now <span>→</span>
            </Link>

            <Link href="/dashboard" className="hero-btn secondary">
              My Dashboard
            </Link>
          </div>

          <div className="hero-trust">
            <span>✓ Premium Quality</span>
            <span>✓ Fast Delivery</span>
            <span>✓ Easy Shopping</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle"></div>

          <div className="hero-floating-card">
            <span className="floating-icon">❄️</span>
            <div>
              <b>Winter Essentials</b>
              <p>Comfort meets style</p>
            </div>
          </div>

          <div className="hero-product-art">
            <div className="hero-art-icon">🧥</div>
            <span>WINTER STYLE</span>
            <h2>Feel The<br />Warmth</h2>
            <p>Made for your comfort.</p>
          </div>

          <div className="hero-discount">
            <span>SEASONAL</span>
            <b>COLLECTION</b>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="home-features container">
        <div className="home-feature">
          <div className="feature-icon">🚚</div>
          <div>
            <h3>Fast Delivery</h3>
            <p>Delivery Across Bangladesh</p>
          </div>
        </div>

        <div className="home-feature">
          <div className="feature-icon">💳</div>
          <div>
            <h3>Cash On Delivery</h3>
            <p>Pay When You Receive</p>
          </div>
        </div>

        <div className="home-feature">
          <div className="feature-icon">⭐</div>
          <div>
            <h3>Premium Quality</h3>
            <p>Quality You Can Trust</p>
          </div>
        </div>

        <div className="home-feature">
          <div className="feature-icon">🎧</div>
          <div>
            <h3>Customer Support</h3>
            <p>We Are Here To Help</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container home-section">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE OUR STORE</span>
            <h2>Shop By Category</h2>
            <p>Find your everyday essentials in one place.</p>
          </div>

          <Link href="/products" className="section-link">
            View All Products →
          </Link>
        </div>

        <div className="home-categories">
          <Link
            href="/products#winter-cloth"
            className="home-category winter-category"
          >
            <div className="category-content">
              <span className="category-tag">WINTER COLLECTION</span>
              <h3>Winter Clothing</h3>
              <p>Stay cozy. Look stylish.</p>
              <span className="category-btn">Explore Collection →</span>
            </div>

            <div className="category-art">🧥</div>
          </Link>

          <Link
            href="/products#loshon"
            className="home-category skincare-category"
          >
            <div className="category-content">
              <span className="category-tag">SKINCARE ESSENTIALS</span>
              <h3>Body Lotion</h3>
              <p>Soft skin. Lasting hydration.</p>
              <span className="category-btn">Explore Collection →</span>
            </div>

            <div className="category-art">🧴</div>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container home-section featured-section">
        <div className="section-heading">
          <div>
            <span className="section-label">HANDPICKED FOR YOU</span>
            <h2>Featured Products</h2>
            <p>Discover our most popular seasonal essentials.</p>
          </div>

          <Link href="/products" className="section-link">
            Shop All →
          </Link>
        </div>

        <div className="grid home-product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="container">
        <div className="home-bottom-banner">
          <div>
            <span className="section-label">YOUR COMFORT, OUR PRIORITY</span>
            <h2>Make Every Season Beautiful.</h2>
            <p>
              Shop your favorites and enjoy a better shopping experience.
            </p>
          </div>

          <Link href="/products" className="hero-btn primary">
            Start Shopping →
          </Link>
        </div>
      </section>
    </>
  );
}
