import { Link } from "react-router-dom";
import ProductGrid from "../../catalog/components/ProductGrid";

export default function NewArrivals({ products }) {
  return (
    <section className="section container" aria-labelledby="new-title">
      <h2 id="new-title" className="section__eyebrow">
        New Arrivals
      </h2>
      <ProductGrid
        products={products}
        className="trending"
        badge={() => "NEW"}
      />
      <p className="section__more">
        <Link to="/shop/all?sort=newest" className="link-brand">
          See all new arrivals
        </Link>
      </p>
    </section>
  );
}
