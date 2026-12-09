import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MapPin, Star, Store } from "lucide-react";
import SellerProducts from "../features/sellers/components/SellerProducts";
import { getSeller } from "../features/sellers/data/sellers";
import NotFound from "./NotFound";

const compact = new Intl.NumberFormat("en-IN", { notation: "compact" });

export default function SellerDetails() {
  const { sellerId } = useParams();
  const seller = getSeller(sellerId);
  return seller ? <Details key={seller.id} seller={seller} /> : <NotFound />;
}

function Details({ seller }) {
  const [following, setFollowing] = useState(false);

  return (
    <div className="container page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Sellers</span>
        <span>/</span>
        <span>{seller.name}</span>
      </nav>

      <header className="seller-head">
        <span className="seller-head__avatar" aria-hidden="true">
          <Store size={36} />
        </span>
        <div className="seller-head__info">
          <h1 className="page-title">{seller.name}</h1>
          <p className="seller-head__tagline">{seller.tagline}</p>
          <ul className="seller-head__stats">
            <li>
              <Star size={15} fill="currentColor" aria-hidden="true" />
              <strong>{seller.rating.toFixed(1)}</strong>
              <span className="muted">
                ({compact.format(seller.ratingCount)} ratings)
              </span>
            </li>
            <li>
              <strong>{compact.format(seller.followers)}</strong>
              <span className="muted">
                {following ? "followers (including you)" : "followers"}
              </span>
            </li>
            <li>
              <MapPin size={15} aria-hidden="true" />
              <span>{seller.location}</span>
            </li>
            <li className="muted">On Fashio since {seller.since}</li>
          </ul>
        </div>
        <button
          type="button"
          className={`btn btn--sm ${following ? "btn--outline" : "btn--brand"}`}
          aria-pressed={following}
          onClick={() => setFollowing((v) => !v)}
        >
          {following ? "Following" : "Follow"}
        </button>
      </header>

      <section className="panel seller-about" aria-labelledby="about-title">
        <h2 id="about-title">About the seller</h2>
        <p>{seller.description}</p>
      </section>

      <SellerProducts seller={seller} />
    </div>
  );
}
