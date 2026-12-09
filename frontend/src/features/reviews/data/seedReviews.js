// Placeholder reviews so every product has something to show. Deterministic:
// the same product always gets the same reviews. Replace with the reviews API.
const AUTHORS = [
  "Aarav S.",
  "Meera K.",
  "Rohan D.",
  "Ishita P.",
  "Kabir M.",
  "Ananya R.",
  "Vikram T.",
  "Diya N.",
];

const BY_STAR = {
  5: [
    [
      "Love it",
      "Fits perfectly and the quality is better than I expected. Would buy again.",
    ],
    [
      "Worth every rupee",
      "Great fabric, true to size and it looks just like the photos.",
    ],
    ["Highly recommend", "Got plenty of compliments the first time I wore it."],
  ],
  4: [
    ["Really good", "Nice quality and comfortable. Delivery was quick too."],
    [
      "Good buy",
      "Looks great, though I would size up if you are between sizes.",
    ],
    [
      "Pretty happy",
      "Solid stitching and a good fit. Colour is slightly different in person.",
    ],
  ],
  3: [
    ["Decent", "It is fine for the price. The fit runs a little small."],
    ["Okay", "Does the job, but I expected the material to feel thicker."],
  ],
};

const DAY = 86400000;
const BASE = Date.UTC(2026, 10, 25);

export function getSeedReviews(product, index = 0) {
  return Array.from({ length: 5 }, (_, j) => {
    const star = [5, 4, 5, 4, 3][(j + index) % 5];
    const options = BY_STAR[star];
    const [title, body] = options[(j + index) % options.length];
    return {
      id: `${product.id}-seed-${j}`,
      productId: product.id,
      author: AUTHORS[(index + j * 3) % AUTHORS.length],
      rating: star,
      title,
      body,
      date: new Date(BASE - (index * 3 + j * 11 + 2) * DAY).toISOString(),
      verified: j !== 3,
    };
  });
}

// Expected share of reviews per star for a given average, as a binomial
// distribution whose mean equals the rating.
export function starDistribution(rating, total) {
  const x = Math.min(Math.max((rating - 1) / 4, 0), 1);
  const choose = [1, 4, 6, 4, 1];
  const weights = choose.map((c, k) => c * x ** k * (1 - x) ** (4 - k));
  const counts = weights.map((w) => Math.round(w * total));
  // index 0 => 1 star ... index 4 => 5 stars
  return {
    1: counts[0],
    2: counts[1],
    3: counts[2],
    4: counts[3],
    5: counts[4],
  };
}
