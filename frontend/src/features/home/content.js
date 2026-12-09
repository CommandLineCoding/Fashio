import { products } from "../catalog/data/catalog";

// Placeholder content for the UI build. Swap the image URLs and data for
// real API responses once the catalogue endpoints exist.
const img = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const navLinks = [
  { label: "Men", to: "/shop/men" },
  { label: "Women", to: "/shop/women" },
  { label: "Kids", to: "/shop/kids" },
  { label: "Trending", to: "/shop/trending" },
];

export const hero = {
  eyebrow: "Festive Lookbook 2026",
  title: "Up to 60% OFF on Top Brands",
  cta: "Explore Now",
  image: img("fashio-hero", 1600, 780),
};

export const categories = [
  { name: "Men's Wear", to: "/shop/men", image: img("cat-men", 200, 200) },
  {
    name: "Women's Wear",
    to: "/shop/women",
    image: img("cat-women", 200, 200),
  },
  {
    name: "Footwear",
    to: "/shop/all?category=Footwear",
    image: img("cat-footwear", 200, 200),
  },
  {
    name: "Accessories",
    to: "/shop/all?category=Accessories",
    image: img("cat-accessories", 200, 200),
  },
  {
    name: "Ethnic",
    to: "/shop/all?category=Ethnic",
    image: img("cat-ethnic", 200, 200),
  },
  {
    name: "Activewear",
    to: "/shop/all?category=Activewear",
    image: img("cat-active", 200, 200),
  },
];

export const hotDeals = products.filter((p) => p.tags.includes("deal"));

export const newArrivals = [...products]
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  .slice(0, 4);

export const trending = products
  .filter((p) => p.tags.includes("trending"))
  .slice(0, 4);

export const footerColumns = [
  {
    title: "Customer Care",
    links: ["Contact Us", "Track Order", "Returns & Refunds", "FAQs"],
  },
  {
    title: "About Fashio",
    links: ["Our Story", "Careers", "Press", "Sustainability"],
  },
  {
    title: "Partner With Us",
    links: ["Seller Registration", "Affiliate Program", "Wholesale"],
  },
];
