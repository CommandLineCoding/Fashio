import { Link } from "react-router-dom";
import ScrollSlider from "../../../components/ScrollSlider";
import ProductCard from "../../catalog/components/ProductCard";
import { useCountdown } from "../hooks/useCountdown";

const DEAL_WINDOW_MS = (4 * 3600 + 12 * 60 + 45) * 1000;

export default function TopDealsBanner({ deals }) {
  const timeLeft = useCountdown(DEAL_WINDOW_MS);

  return (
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
        <ScrollSlider
          label="hot deals"
          slideWidth={290}
          className="slider--deals"
        >
          {deals.map((deal) => (
            <ProductCard key={deal.id} product={deal} variant="deal" />
          ))}
        </ScrollSlider>
      </div>
    </section>
  );
}
