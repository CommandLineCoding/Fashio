import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart } from "lucide-react";
import { formatPrice } from "../../../utils/format";
import { placeholderSrcSet } from "../../../utils/image";
import { toggleWishlist } from "../../cart/store/wishlistSlice";
import { selectIsWished } from "../../cart/store/selectors";
import { useToast } from "../../notifications/useToast";

export default function ProductCard({ product, variant = "grid", badge }) {
  const { id, brand, name, price, mrp, discount, image, imageSeed } = product;
  const dispatch = useDispatch();
  const wished = useSelector(selectIsWished(id));
  const toast = useToast();

  const toggle = () => {
    dispatch(toggleWishlist(id));
    toast.info(wished ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <article className={`product product--${variant}`}>
      <div className="product__media">
        <Link to={`/product/${id}`} tabIndex={-1} aria-hidden="true">
          <img
            src={image}
            srcSet={placeholderSrcSet(imageSeed, [320, 480, 640], 1.25)}
            sizes={
              variant === "deal"
                ? "290px"
                : "(max-width: 720px) 50vw, (max-width: 1100px) 33vw, 320px"
            }
            alt=""
            loading="lazy"
            decoding="async"
            width="480"
            height="600"
          />
        </Link>
        {badge && <span className="tag-new">{badge}</span>}
        {variant === "deal" ? (
          <span className="tag-off">-{discount}% OFF</span>
        ) : (
          <button
            type="button"
            className={`product__wish${wished ? " is-on" : ""}`}
            aria-pressed={wished}
            aria-label={`${wished ? "Remove" : "Add"} ${name} ${wished ? "from" : "to"} wishlist`}
            onClick={toggle}
          >
            <Heart size={18} fill={wished ? "currentColor" : "none"} />
          </button>
        )}
      </div>
      <Link to={`/product/${id}`} className="product__body">
        <p className="product__brand">{brand}</p>
        <p className="product__name">{name}</p>
        <p className="product__price">
          <strong>{formatPrice(price)}</strong>
          <s>{formatPrice(mrp)}</s>
          {variant === "grid" && (
            <span className="chip-off">{discount}% OFF</span>
          )}
        </p>
      </Link>
    </article>
  );
}
