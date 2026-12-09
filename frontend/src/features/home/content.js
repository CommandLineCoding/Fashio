import { products } from "../catalog/data/catalog";
import { placeholderImage } from "../../utils/image";

// Placeholder content for the UI build. Swap the image URLs and data for
// real API responses once the catalogue endpoints exist.
const img = (seed, w, h) => placeholderImage(seed, w, h);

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
  imageSeed: "fashio-hero",
  image: img("fashio-hero", 1600, 780),
};

export const categories = [
  { name: "Men's Wear", to: "/shop/men", image: img("cat-men", 176, 176) },
  {
    name: "Women's Wear",
    to: "/shop/women",
    image: img("cat-women", 176, 176),
  },
  {
    name: "Footwear",
    to: "/shop/all?category=Footwear",
    image: img("cat-footwear", 176, 176),
  },
  {
    name: "Accessories",
    to: "/shop/all?category=Accessories",
    image: img("cat-accessories", 176, 176),
  },
  {
    name: "Ethnic",
    to: "/shop/all?category=Ethnic",
    image: img("cat-ethnic", 176, 176),
  },
  {
    name: "Activewear",
    to: "/shop/all?category=Activewear",
    image: img("cat-active", 176, 176),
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
    links: [
      { label: "Contact Us", to: "/info/contact" },
      { label: "Track Order", to: "/account/orders" },
      { label: "Returns & Refunds", to: "/info/returns" },
      { label: "FAQs", to: "/info/faqs" },
    ],
  },
  {
    title: "About Fashio",
    links: [
      { label: "Our Story", to: "/info/our-story" },
      { label: "Careers", to: "/info/careers" },
      { label: "Press", to: "/info/press" },
      { label: "Sustainability", to: "/info/sustainability" },
    ],
  },
  {
    title: "Partner With Us",
    links: [
      { label: "Seller Registration", to: "/seller" },
      { label: "Affiliate Program", to: "/info/affiliate" },
      { label: "Wholesale", to: "/info/wholesale" },
    ],
  },
];

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "X", href: "https://x.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
];
