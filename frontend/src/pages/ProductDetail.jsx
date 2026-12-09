import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart, RotateCcw, ShoppingBag, Star, Truck } from "lucide-react";
import ProductCard from "../features/catalog/components/ProductCard";
import ProductGallery from "../features/catalog/components/ProductGallery";
import ScrollSlider from "../components/ScrollSlider";
import ProductReviews from "../features/reviews/components/ProductReviews";
import SellerInfoCard from "../features/sellers/components/SellerInfoCard";
import { getSeller } from "../features/sellers/data/sellers";
import NotFound from "./NotFound";
import { getProduct, products } from "../features/catalog/data/catalog";
import { formatPrice } from "../utils/format";
import { addToBag } from "../features/cart/store/bagSlice";
import { openCart } from "../features/cart/store/cartDrawerSlice";
import { toggleWishlist } from "../features/cart/store/wishlistSlice";
import { selectIsWished } from "../features/cart/store/selectors";
import { useToast } from "../features/notifications/useToast";

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProduct(id);

  // Keyed by id so size/gallery state resets when navigating between products.
  return product ? <Detail key={product.id} product={product} /> : <NotFound />;
}

function Detail({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wished = useSelector(selectIsWished(product.id));
  const toast = useToast();
  const [size, setSize] = useState(null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);

  // Same category first, then same gender, so thin categories still fill up.
  const similar = products
    .filter((p) => p.id !== product.id)
    .map((p) => ({
      p,
      score:
        (p.category === product.category ? 2 : 0) +
        (p.gender === product.gender ? 1 : 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ p }) => p);

  const seller = getSeller(product.sellerId);

  const onAdd = () => {
    if (!size) {
      setError(true);
      return;
    }
    dispatch(addToBag({ id: product.id, size }));
    dispatch(openCart());
    setAdded(true);
  };

  return (
    <div className="container pdp">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to={`/shop/all?category=${product.category}`}>
          {product.category}
        </Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="pdp__grid">
        <ProductGallery
          images={product.images}
          thumbs={product.thumbs}
          alt={`${product.brand} ${product.name}`}
        />

        <div className="pdp__info">
          <p className="pdp__brand">{product.brand}</p>
          <h1 className="pdp__name">{product.name}</h1>
          <p className="pdp__rating">
            <Star size={16} fill="currentColor" /> {product.rating.toFixed(1)}
            <span> · Verified buyers</span>
          </p>

          <p className="pdp__price">
            <strong>{formatPrice(product.price)}</strong>
            <s>{formatPrice(product.mrp)}</s>
            <span className="chip-off">{product.discount}% OFF</span>
          </p>
          <p className="muted">Inclusive of all taxes</p>

          <div className="sizes">
            <div className="sizes__head">
              <h2>Select size</h2>
              {error && (
                <span className="field__error" role="alert">
                  Please select a size
                </span>
              )}
            </div>
            <div className="sizes__list" role="radiogroup" aria-label="Size">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={size === s}
                  className={size === s ? "is-active" : ""}
                  onClick={() => {
                    setSize(s);
                    setError(false);
                    setAdded(false);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="pdp__actions">
            {added ? (
              <button
                type="button"
                className="btn btn--crimson btn--lg"
                onClick={() => navigate("/cart")}
              >
                <ShoppingBag size={20} /> Go to bag
              </button>
            ) : (
              <button
                type="button"
                className="btn btn--brand btn--lg"
                onClick={onAdd}
              >
                <ShoppingBag size={20} /> Add to bag
              </button>
            )}
            <button
              type="button"
              className={`btn btn--outline btn--lg${wished ? " is-on" : ""}`}
              aria-pressed={wished}
              onClick={() => {
                dispatch(toggleWishlist(product.id));
                toast.info(
                  wished ? "Removed from wishlist" : "Added to wishlist",
                );
              }}
            >
              <Heart size={20} fill={wished ? "currentColor" : "none"} />
              {wished ? "Wishlisted" : "Wishlist"}
            </button>
          </div>
          {added && (
            <p className="pdp__added" role="status">
              Added to your bag.
            </p>
          )}

          <ul className="perks">
            <li>
              <Truck size={18} /> Free delivery on orders above ₹1,999
            </li>
            <li>
              <RotateCcw size={18} /> 14-day easy returns and exchanges
            </li>
          </ul>

          {seller && <SellerInfoCard seller={seller} />}

          <div className="pdp__desc">
            <h2>Product details</h2>
            <p>{product.description}</p>
          </div>
        </div>
      </div>

      <ProductReviews product={product} />

      {similar.length > 0 && (
        <section className="section" aria-labelledby="similar-title">
          <h2 id="similar-title" className="section__eyebrow">
            You may also like
          </h2>
          <ScrollSlider label="similar products" slideWidth={250}>
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </ScrollSlider>
        </section>
      )}
    </div>
  );
}
