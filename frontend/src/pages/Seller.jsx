import { Link } from "react-router-dom";
import { IndianRupee, Store, Truck } from "lucide-react";

const perks = [
  {
    icon: Store,
    title: "Your own storefront",
    text: "List your catalogue in minutes and reach shoppers who love fashion.",
  },
  {
    icon: Truck,
    title: "Pan-India delivery",
    text: "Ship to every pincode with our logistics partners and easy returns.",
  },
  {
    icon: IndianRupee,
    title: "Fast payouts",
    text: "Get paid within 7 days of delivery, with transparent fees.",
  },
];

const steps = [
  "Create your seller account",
  "Add your products and prices",
  "Receive orders and start shipping",
];

export default function Seller() {
  return (
    <>
      <section className="seller-hero">
        <div className="container seller-hero__inner">
          <p className="hero__eyebrow">Sell on Fashio</p>
          <h1>Grow your fashion brand with millions of shoppers</h1>
          <div className="seller-hero__cta">
            <Link to="/register?role=vendor" className="btn btn--brand btn--sm">
              Start selling
            </Link>
            <Link to="/login" className="btn btn--ghost btn--sm">
              Log in to Seller Hub
            </Link>
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="why-title">
        <h2 id="why-title" className="section__eyebrow">
          Why sell with us
        </h2>
        <div className="perk-cards">
          {perks.map(({ icon, title, text }) => {
            const Icon = icon;
            return (
              <article key={title} className="perk-card">
                <Icon size={28} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="container section" aria-labelledby="how-title">
        <h2 id="how-title" className="section__eyebrow">
          How it works
        </h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s}>
              <span>{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
