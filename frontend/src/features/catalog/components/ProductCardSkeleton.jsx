export default function ProductCardSkeleton() {
  return (
    <div className="product product--grid product--skeleton" aria-hidden="true">
      <div className="product__media skeleton" />
      <div className="product__body">
        <span className="skeleton skeleton--line skeleton--short" />
        <span className="skeleton skeleton--line" />
        <span className="skeleton skeleton--line skeleton--price" />
      </div>
    </div>
  );
}
