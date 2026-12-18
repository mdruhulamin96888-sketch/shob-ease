import Link from "next/link";
import ProductImage from "./ProductImage";

export default function ProductCard({ p }) {
  return (
    <Link href={`/products/${p.id}`} className="card">
      <div className="imgbox"><ProductImage src={p.image} alt={p.name} /></div>
      <div className="cbody">
        <span className="tag">{p.category}</span>
        <h3>{p.name}</h3>
        <p className="muted clamp">{p.details}</p>
        <strong className="price">৳ {p.price}</strong>
      </div>
    </Link>
  );
}
