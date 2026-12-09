import { Link } from "react-router-dom";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  YoutubeIcon,
} from "../components/BrandIcons";
import NewsletterForm from "../features/home/components/NewsletterForm";
import { footerColumns, socialLinks } from "../features/home/content";

const SOCIAL_ICONS = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  X: XIcon,
  YouTube: YoutubeIcon,
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="footer__title">{col.title}</h2>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="footer__title">Stay Updated</h2>
          <p className="footer__text">
            Subscribe to our newsletter for the latest trends and offers.
          </p>
          <NewsletterForm />
          <ul className="social" aria-label="Follow Fashio">
            {socialLinks.map(({ label, href }) => {
              const Icon = SOCIAL_ICONS[label];
              return (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Fashio on ${label}`}
                  >
                    <Icon size={18} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <p className="footer__copy">
        © 2026 Fashio E-Commerce. All rights reserved.
      </p>
    </footer>
  );
}
