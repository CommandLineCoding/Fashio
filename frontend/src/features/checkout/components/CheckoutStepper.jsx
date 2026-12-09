import { Check } from "lucide-react";

// Progress bar for the checkout. Finished steps can be revisited.
export default function CheckoutStepper({ steps, current, onStepClick }) {
  return (
    <ol className="steps-bar" aria-label="Checkout progress">
      {steps.map((label, i) => {
        const state = i < current ? "done" : i === current ? "current" : "todo";
        const badge = state === "done" ? <Check size={16} /> : i + 1;
        return (
          <li
            key={label}
            className={`steps-bar__item is-${state}`}
            aria-current={state === "current" ? "step" : undefined}
          >
            {state === "done" ? (
              <button type="button" onClick={() => onStepClick(i)}>
                <span className="steps-bar__badge">{badge}</span>
                {label}
              </button>
            ) : (
              <span className="steps-bar__label">
                <span className="steps-bar__badge">{badge}</span>
                {label}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
