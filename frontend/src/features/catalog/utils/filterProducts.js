export const sections = {
  all: { title: "All Products" },
  men: { title: "Men", gender: ["men", "unisex"] },
  women: { title: "Women", gender: ["women", "unisex"] },
  kids: { title: "Kids", gender: ["kids"] },
  trending: { title: "Trending", tag: "trending" },
};

export const discountOptions = [
  { id: "30", label: "30% and above", min: 30 },
  { id: "50", label: "50% and above", min: 50 },
];

export const sortOptions = [
  { id: "relevance", label: "Recommended" },
  { id: "popularity", label: "Popularity" },
  { id: "newest", label: "Newest First" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "discount", label: "Better Discount" },
  { id: "rating", label: "Customer Rating" },
];

// `params` is a URLSearchParams. Multi-value filters are comma separated.
export function filterProducts(products, sectionKey, params) {
  const section = Object.hasOwn(sections, sectionKey)
    ? sections[sectionKey]
    : sections.all;
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const categories = params.get("category")?.split(",").filter(Boolean) ?? [];
  const brandList = params.get("brand")?.split(",").filter(Boolean) ?? [];
  const colorList = params.get("color")?.split(",").filter(Boolean) ?? [];
  const minPrice = Number(params.get("minPrice")) || 0;
  const maxPrice = Number(params.get("maxPrice")) || Infinity;
  const discount = discountOptions.find((d) => d.id === params.get("discount"));

  const list = products.filter((p) => {
    if (section.gender && !section.gender.includes(p.gender)) return false;
    if (section.tag && !p.tags.includes(section.tag)) return false;
    if (q) {
      const hay =
        `${p.brand} ${p.name} ${p.category} ${p.gender}`.toLowerCase();
      if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
    }
    if (categories.length && !categories.includes(p.category)) return false;
    if (brandList.length && !brandList.includes(p.brand)) return false;
    if (colorList.length && !colorList.includes(p.color)) return false;
    if (p.price < minPrice || p.price > maxPrice) return false;
    if (discount && p.discount < discount.min) return false;
    return true;
  });

  const sort = params.get("sort") ?? "relevance";
  const sorted = [...list];
  if (sort === "popularity")
    sorted.sort((a, b) => b.reviewCount - a.reviewCount);
  if (sort === "newest")
    sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  if (sort === "discount") sorted.sort((a, b) => b.discount - a.discount);
  if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
  return sorted;
}
