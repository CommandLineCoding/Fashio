import { Link } from "react-router-dom";

export default function HeroBanner({ hero }) {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${hero.image})` }}
      aria-label="Featured offer"
    >
      <div className="hero__content">
        <p className="hero__eyebrow">{hero.eyebrow}</p>
        <p className="hero__title">{hero.title}</p>
        <Link to="/shop/trending" className="btn btn--brand btn--sm">
          {hero.cta}
        </Link>
      </div>
    </section>
  );
}
