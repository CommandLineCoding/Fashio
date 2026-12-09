import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";

export default function ProductGrid({
  products,
  loading = false,
  skeletonCount = 9,
  className = "shop__grid",
  badge,
}) {
  return (
    <div className={className} aria-busy={loading}>
      {loading
        ? Array.from({ length: skeletonCount }, (_, i) => (
            <ProductCardSkeleton key={i} />
          ))
        : products.map((p) => (
            <ProductCard key={p.id} product={p} badge={badge?.(p)} />
          ))}
    </div>
  );
}
