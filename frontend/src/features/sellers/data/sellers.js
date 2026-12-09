// Placeholder seller directory. Replace with the sellers API once it exists.
export const sellers = [
  {
    id: "urban-collective",
    name: "Urban Collective",
    tagline: "Everyday menswear built to last",
    description:
      "A Bengaluru studio making sharp, easy menswear: jackets, denim, shirts and chinos in honest fabrics, sold direct to shoppers.",
    location: "Bengaluru, Karnataka",
    since: 2021,
    rating: 4.4,
    ratingCount: 8120,
    followers: 21400,
    brands: [
      "Urban Edge",
      "Denim Co.",
      "Northline",
      "Basil & Co.",
      "Weekend Lab",
      "Hide & Co.",
    ],
  },
  {
    id: "atelier-noir",
    name: "Atelier Noir",
    tagline: "Tailoring and occasion wear",
    description:
      "Mumbai-based label for blazers, silk skirts and resort wear. Small batches, clean cuts and a bias for texture.",
    location: "Mumbai, Maharashtra",
    since: 2019,
    rating: 4.6,
    ratingCount: 5340,
    followers: 33800,
    brands: [
      "Sartorial Co.",
      "A.W.E. Collection",
      "Silk & Flow",
      "Linen Lane",
      "Petal & Pine",
    ],
  },
  {
    id: "heritage-looms",
    name: "Heritage Looms",
    tagline: "Handloom and festive ethnic wear",
    description:
      "Working directly with weaving clusters in Varanasi to bring Banarasi silks, embroidered kurtas and festive sets to your wardrobe.",
    location: "Varanasi, Uttar Pradesh",
    since: 2018,
    rating: 4.7,
    ratingCount: 3980,
    followers: 18900,
    brands: ["Banaras Weave", "Kasturi", "Rang Rasiya"],
  },
  {
    id: "footprint-hub",
    name: "Footprint Hub",
    tagline: "Sneakers, loafers and kids' shoes",
    description:
      "A Delhi footwear specialist with comfort-first soles, from court sneakers to chunky loafers and playground-ready kids' shoes.",
    location: "New Delhi, Delhi",
    since: 2020,
    rating: 4.3,
    ratingCount: 6710,
    followers: 15200,
    brands: ["Stride", "Step Studio", "Hop Along"],
  },
  {
    id: "little-explorers",
    name: "Little Explorers Co.",
    tagline: "Soft, playful clothes for kids",
    description:
      "Pune's favourite kidswear studio: soft cottons, sturdy denim and prints children actually ask for.",
    location: "Pune, Maharashtra",
    since: 2022,
    rating: 4.5,
    ratingCount: 2190,
    followers: 9600,
    brands: ["Little Explorer"],
  },
  {
    id: "studio-and-carry",
    name: "Studio & Carry",
    tagline: "Activewear, bags and accessories",
    description:
      "Gear for moving and carrying: training leggings, running tees, totes, crossbodies and sunglasses.",
    location: "Hyderabad, Telangana",
    since: 2021,
    rating: 4.2,
    ratingCount: 4470,
    followers: 12100,
    brands: ["Studio Flex", "Pace", "Luxe Carry", "Carry Co.", "Optic House"],
  },
];

const SELLER_BY_BRAND = Object.fromEntries(
  sellers.flatMap((s) => s.brands.map((brand) => [brand, s.id])),
);

export const sellerIdForBrand = (brand) => SELLER_BY_BRAND[brand];
export const getSeller = (id) => sellers.find((s) => s.id === id);
