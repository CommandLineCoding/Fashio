// Order lifecycle as the UI shows it. Until the orders API exists, new orders
// start as "confirmed" and the user can cancel them; later stages come from
// the backend.
export const STATUS_META = {
  confirmed: { label: "Confirmed", tone: "success" },
  shipped: { label: "Shipped", tone: "info" },
  out_for_delivery: { label: "Out for delivery", tone: "info" },
  delivered: { label: "Delivered", tone: "success" },
  cancelled: { label: "Cancelled", tone: "danger" },
};

export const TIMELINE = [
  "confirmed",
  "shipped",
  "out_for_delivery",
  "delivered",
];

// Orders saved before statuses existed count as confirmed.
export const orderStatus = (order) => order.status ?? "confirmed";

export const isCancellable = (order) => orderStatus(order) === "confirmed";

export const STATUS_FILTERS = [
  { id: "all", label: "All orders" },
  { id: "active", label: "In progress" },
  { id: "delivered", label: "Delivered" },
  { id: "cancelled", label: "Cancelled" },
];

export function matchesFilter(order, filter) {
  const status = orderStatus(order);
  if (filter === "all") return true;
  if (filter === "active") return TIMELINE.slice(0, 3).includes(status);
  return status === filter;
}
