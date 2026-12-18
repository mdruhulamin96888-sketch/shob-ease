import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/products";

export const metadata = { title: "Winter Cloth and Loshon" };

export default function ProductsPage() {
  return (
    <div className="container">
      <h1 className="pagetitle">Winter Cloth and Lotion</h1>
      {categories.map((c) => (
        <section key={c} id={c.toLowerCase().replace(" ", "-")} className="catsec">
          <h2 className="title">{c === "Winter Cloth" ? "🧥" : "🧴"} {c}</h2>
          <div className="grid">
            {products.filter((p) => p.category === c).map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
