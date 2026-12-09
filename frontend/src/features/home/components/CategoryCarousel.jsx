import { Link } from "react-router-dom";
import ScrollSlider from "../../../components/ScrollSlider";

export default function CategoryCarousel({ categories }) {
  return (
    <section className="section container" aria-labelledby="cat-title">
      <h2 id="cat-title" className="section__eyebrow">
        Shop by Category
      </h2>
      <ScrollSlider
        label="categories"
        slideWidth={150}
        className="slider--cats"
      >
        {categories.map((cat) => (
          <Link key={cat.name} to={cat.to} className="category">
            <img
              src={cat.image}
              alt=""
              loading="lazy"
              decoding="async"
              width="88"
              height="88"
            />
            <span>{cat.name}</span>
          </Link>
        ))}
      </ScrollSlider>
    </section>
  );
}
