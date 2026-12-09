import { Check, CircleX } from "lucide-react";
import { STATUS_META, TIMELINE, orderStatus } from "../utils/status";

export default function OrderTimeline({ order }) {
  const status = orderStatus(order);

  if (status === "cancelled") {
    return (
      <p className="timeline-cancelled" role="status">
        <CircleX size={18} aria-hidden="true" /> This order was cancelled.
      </p>
    );
  }

  const current = TIMELINE.indexOf(status);
  return (
    <ol className="timeline" aria-label="Order progress">
      {TIMELINE.map((step, i) => {
        const state = i < current ? "done" : i === current ? "current" : "todo";
        return (
          <li
            key={step}
            className={`timeline__step is-${state}`}
            aria-current={state === "current" ? "step" : undefined}
          >
            <span className="timeline__dot">
              {state === "done" ||
              (state === "current" && step === "delivered") ? (
                <Check size={14} />
              ) : null}
            </span>
            {STATUS_META[step].label}
          </li>
        );
      })}
    </ol>
  );
}
