import { Link } from "react-router-dom";
import { placeholderImage, placeholderSrcSet } from "../../../utils/image";

// The hero is the largest thing above the fold, so it is a real <img> (not a
// CSS background): it can be prioritised and served at the right size.
export default function HeroBanner({ hero }) {
  return (
    <section className="hero" aria-label="Featured offer">
      <img
        className="hero__img"
        src={placeholderImage(hero.imageSeed, 1200, 585)}
        srcSet={placeholderSrcSet(
          hero.imageSeed,
          [640, 960, 1280, 1920, 2560],
          0.4875,
        )}
        sizes="100vw"
        alt=""
        width="1600"
        height="780"
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero__content">
        <h1 className="hero__eyebrow">{hero.eyebrow}</h1>
        <p className="hero__title">{hero.title}</p>
        <Link to="/shop/trending" className="btn btn--brand btn--sm">
          {hero.cta}
        </Link>
      </div>
    </section>
  );
}
