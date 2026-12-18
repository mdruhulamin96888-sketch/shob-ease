export default function ProductImage({ src, alt }) {
  if (!src) return <div className="noimg">📷<small></small></div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className="img" />;
}
