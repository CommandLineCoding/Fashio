import { footerColumns } from "../features/home/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h3 className="footer__title">{col.title}</h3>
            <ul>
              {col.links.map((label) => (
                <li key={label}>
                  <a href="#top">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="footer__title">Stay Updated</h3>
          <p className="footer__text">
            Subscribe to our newsletter for the latest trends and offers.
          </p>
          <form
            className="newsletter"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Newsletter"
          >
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
      <p className="footer__copy">
        © 2026 Fashio E-Commerce. All rights reserved.
      </p>
    </footer>
  );
}
