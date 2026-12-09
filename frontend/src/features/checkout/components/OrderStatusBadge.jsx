import { STATUS_META, orderStatus } from "../utils/status";

export default function OrderStatusBadge({ order }) {
  const { label, tone } = STATUS_META[orderStatus(order)];
  return <span className={`status status--${tone}`}>{label}</span>;
}
