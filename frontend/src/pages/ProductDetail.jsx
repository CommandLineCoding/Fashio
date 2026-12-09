import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart, RotateCcw, ShoppingBag, Star, Truck } from "lucide-react";
import ProductCard from "../features/catalog/components/ProductCard";
import NotFound from "./NotFound";
import { getProduct, products } from "../features/catalog/data/catalog";
import { formatPrice } from "../utils/format";
import { addToBag } from "../features/cart/store/bagSlice";
import { toggleWishlist } from "../features/cart/store/wishlistSlice";
import { selectIsWished } from "../features/cart/store/selectors";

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
  const [active, setActive] = useState(0);
  const [size, setSize] = useState(null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);

  const similar = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const onAdd = () => {
    if (!size) {
      setError(true);
      return;
    }
    dispatch(addToBag({ id: product.id, size }));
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
        <div className="gallery">
          <ul className="gallery__thumbs">
            {product.images.map((src, i) => (
              <li key={src}>
                <button
                  type="button"
                  className={i === active ? "is-active" : ""}
                  aria-label={`Show image ${i + 1}`}
                  onClick={() => setActive(i)}
                >
                  <img src={src} alt="" />
                </button>
              </li>
            ))}
          </ul>
          <div className="gallery__main">
            <img
              src={product.images[active]}
              alt={`${product.brand} ${product.name}`}
            />
          </div>
        </div>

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
                onClick={() => navigate("/bag")}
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
              onClick={() => dispatch(toggleWishlist(product.id))}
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

          <div className="pdp__desc">
            <h2>Product details</h2>
            <p>{product.description}</p>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="section" aria-labelledby="similar-title">
          <h2 id="similar-title" className="section__eyebrow">
            You may also like
          </h2>
          <div className="trending">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
