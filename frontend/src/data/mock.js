// Placeholder content for the UI build. Swap the image URLs and data for
// real API responses once the catalogue endpoints exist.
const img = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const navLinks = [
  { label: "Men", to: "/" },
  { label: "Women", to: "/" },
  { label: "Kids", to: "/" },
  { label: "Trending", to: "/" },
];

export const hero = {
  eyebrow: "Festive Lookbook 2026",
  title: "Up to 60% OFF on Top Brands",
  cta: "Explore Now",
  image: img("fashio-hero", 1600, 780),
};

export const categories = [
  { name: "Men's Wear", image: img("cat-men", 200, 200) },
  { name: "Women's Wear", image: img("cat-women", 200, 200) },
  { name: "Footwear", image: img("cat-footwear", 200, 200) },
  { name: "Accessories", image: img("cat-accessories", 200, 200) },
  { name: "Ethnic", image: img("cat-ethnic", 200, 200) },
  { name: "Activewear", image: img("cat-active", 200, 200) },
];

export const hotDeals = [
  {
    id: 1,
    brand: "Urban Edge",
    name: "Olive Bomber Jacket",
    price: 1299,
    mrp: 2599,
    discount: 50,
    image: img("deal-jacket", 640, 800),
  },
  {
    id: 2,
    brand: "Denim Co.",
    name: "Vintage Straight Jeans",
    price: 1499,
    mrp: 2499,
    discount: 40,
    image: img("deal-jeans", 640, 800),
  },
  {
    id: 3,
    brand: "Luxe Carry",
    name: "Black Crossbody Bag",
    price: 899,
    mrp: 2249,
    discount: 60,
    image: img("deal-bag", 640, 800),
  },
  {
    id: 4,
    brand: "Stride",
    name: "White Court Sneakers",
    price: 1799,
    mrp: 2999,
    discount: 40,
    image: img("deal-sneakers", 640, 800),
  },
];

export const trending = [
  {
    id: 1,
    brand: "A.W.E. Collection",
    name: "Premium Resort Wear",
    price: 1999,
    mrp: 3999,
    discount: 50,
    image: img("trend-resort", 480, 640),
  },
  {
    id: 2,
    brand: "Sartorial Co.",
    name: "Charcoal Double Breasted Blazer",
    price: 3499,
    mrp: 6999,
    discount: 50,
    image: img("trend-blazer", 480, 640),
  },
  {
    id: 3,
    brand: "Silk & Flow",
    name: "Emerald Silk Midi Skirt",
    price: 2199,
    mrp: 4399,
    discount: 50,
    image: img("trend-skirt", 480, 640),
  },
  {
    id: 4,
    brand: "Step Studio",
    name: "Beige Suede Chunky Loafers",
    price: 2899,
    mrp: 5799,
    discount: 50,
    image: img("trend-loafers", 480, 640),
  },
];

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

// Header badge counts; replace with wishlist/bag state later.
export const headerCounts = { wishlist: 3, bag: 2 };
