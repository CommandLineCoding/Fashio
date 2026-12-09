import { Link } from "react-router-dom";
import ProductCard from "../features/catalog/components/ProductCard";
import { useCountdown } from "../features/home/hooks/useCountdown";
import { categories, hero, hotDeals, trending } from "../features/home/content";

const DEAL_WINDOW_MS = (4 * 3600 + 12 * 60 + 45) * 1000;

export default function Home() {
  const timeLeft = useCountdown(DEAL_WINDOW_MS);

  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: `url(${hero.image})` }}
      >
        <div className="hero__content">
          <p className="hero__eyebrow">{hero.eyebrow}</p>
          <p className="hero__title">{hero.title}</p>
          <Link to="/shop/trending" className="btn btn--brand btn--sm">
            {hero.cta}
          </Link>
        </div>
      </section>

      <section className="section container" aria-labelledby="cat-title">
        <h2 id="cat-title" className="section__eyebrow">
          Shop by Category
        </h2>
        <ul className="categories">
          {categories.map((cat) => (
            <li key={cat.name}>
              <Link to={cat.to} className="category">
                <img src={cat.image} alt="" loading="lazy" />
                <span>{cat.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container" aria-labelledby="deals-title">
        <div className="deals">
          <div className="deals__head">
            <div>
              <h2 id="deals-title" className="deals__title">
                Hot Deals of the Day
              </h2>
              <p className="deals__timer">
                Ends in: <strong>{timeLeft}</strong>
              </p>
            </div>
            <Link to="/shop/all?discount=50" className="deals__all">
              View All
            </Link>
          </div>
          <div className="deals__scroller">
            {hotDeals.map((deal) => (
              <ProductCard key={deal.id} product={deal} variant="deal" />
            ))}
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="trend-title">
        <h2 id="trend-title" className="section__eyebrow">
          Trending Now
        </h2>
        <div className="trending">
          {trending.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </>
  );
}
