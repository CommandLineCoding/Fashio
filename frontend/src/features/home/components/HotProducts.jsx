import ProductGrid from "../../catalog/components/ProductGrid";

export default function HotProducts({ products }) {
  return (
    <section className="section container" aria-labelledby="trend-title">
      <h2 id="trend-title" className="section__eyebrow">
        Trending Now
      </h2>
      <ProductGrid products={products} className="trending" />
    </section>
  );
}
