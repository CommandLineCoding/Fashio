import { useState } from "react";
import { processPayment } from "../../../services/paymentService";
import { getErrorMessage } from "../../../utils/errors";
import { formatPrice } from "../../../utils/format";
import MockPaymentWidget from "./MockPaymentWidget";
import UpiForm from "./UpiForm";

const methods = [
  { id: "card", label: "Credit / Debit card" },
  { id: "upi", label: "UPI (GPay, PhonePe, Paytm)" },
  { id: "cod", label: "Cash on delivery" },
];

// Step 3: pick a payment method and pay. `onPaid` receives { method, label }.
export default function PaymentStep({ total, onBack, onPaid }) {
  const [method, setMethod] = useState("card");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const pay = async (details) => {
    setBusy(true);
    setError(null);
    try {
      onPaid(await processPayment({ method, ...details }));
    } catch (e) {
      setError(getErrorMessage(e));
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="pay" role="radiogroup" aria-label="Payment method">
        {methods.map((m) => (
          <label
            key={m.id}
            className={`pay__opt${method === m.id ? " is-active" : ""}`}
          >
            <input
              type="radio"
              name="payment"
              checked={method === m.id}
              disabled={busy}
              onChange={() => {
                setMethod(m.id);
                setError(null);
              }}
            />
            <span>{m.label}</span>
          </label>
        ))}
      </div>

      <div className="pay__panel">
        {method === "card" && (
          <MockPaymentWidget
            amount={total}
            busy={busy}
            error={error}
            onPay={pay}
          />
        )}
        {method === "upi" && (
          <UpiForm amount={total} busy={busy} error={error} onPay={pay} />
        )}
        {method === "cod" && (
          <div className="widget">
            <p className="muted">
              Pay {formatPrice(total)} in cash or by UPI when your order is
              delivered.
            </p>
            <button
              type="button"
              className="btn btn--brand btn--lg"
              disabled={busy}
              onClick={() => pay({})}
            >
              {busy ? "PLACING ORDER…" : "PLACE ORDER"}
            </button>
          </div>
        )}
      </div>

      <div className="step-actions">
        <button
          type="button"
          className="btn btn--outline btn--sm"
          disabled={busy}
          onClick={onBack}
        >
          Back
        </button>
      </div>
    </div>
  );
}
