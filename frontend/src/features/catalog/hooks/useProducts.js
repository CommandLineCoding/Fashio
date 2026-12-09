import { useEffect, useMemo, useState } from "react";
import { products } from "../data/catalog";
import { filterProducts } from "../utils/filterProducts";

const LATENCY_MS = 350;

// Stand-in for the catalogue API. Results are computed instantly, but a new
// section or search term reports `loading` for a moment (like a network fetch
// would) so the UI can show skeletons. Tweaking filters keeps the previous
// results on screen instead of flashing, as a cached request would.
export function useProducts(section, params) {
  const query = params.toString();
  const results = useMemo(
    () => filterProducts(products, section, new URLSearchParams(query)),
    [section, query],
  );

  const fetchKey = `${section}|${params.get("q") ?? ""}`;
  const [settledKey, setSettledKey] = useState(null);
  useEffect(() => {
    const timer = setTimeout(() => setSettledKey(fetchKey), LATENCY_MS);
    return () => clearTimeout(timer);
  }, [fetchKey]);

  return { products: results, loading: settledKey !== fetchKey };
}
