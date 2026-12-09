import { useForm, useWatch } from "react-hook-form";
import { Lock } from "lucide-react";
import FormAlert from "../../../components/FormAlert";
import { zodResolver } from "../../../utils/zodResolver";
import { formatPrice } from "../../../utils/format";
import { cardSchema } from "../schemas";
import { cardBrand, formatCardNumber, formatExpiry } from "../utils/card";

// Card form styled like an embedded gateway widget. Card details live only in
// this form's state and are handed to the (mock) payment service; they are
// never put in the store or the order.
export default function MockPaymentWidget({ amount, busy, error, onPay }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({ resolver: zodResolver(cardSchema) });

  const number = register("number");
  const expiry = register("expiry");
  const brand = cardBrand(useWatch({ control, name: "number" }) ?? "");

  return (
    <form
      onSubmit={handleSubmit((card) => onPay({ card }))}
      noValidate
      className="widget"
    >
      <div className="widget__banner">
        <Lock size={14} aria-hidden="true" />
        <span>
          <strong>Test mode.</strong> No real payment is made. Use{" "}
          <code>4242 4242 4242 4242</code> to succeed or{" "}
          <code>4000 0000 0000 0002</code> to see a decline.
        </span>
      </div>

      <FormAlert message={error} />

      <div className="form-grid">
        <div className="form-grid__wide">
          <label htmlFor="card-number" className="field__label">
            Card number{" "}
            {brand !== "Card" && <span className="widget__brand">{brand}</span>}
          </label>
          <input
            id="card-number"
            className="input input--sm"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="1234 5678 9012 3456"
            aria-invalid={!!errors.number}
            {...number}
            onChange={(e) => {
              e.target.value = formatCardNumber(e.target.value);
              number.onChange(e);
            }}
          />
          {errors.number && (
            <p className="field__error" role="alert">
              {errors.number.message}
            </p>
          )}
        </div>
        <div className="form-grid__wide">
          <label htmlFor="card-name" className="field__label">
            Name on card
          </label>
          <input
            id="card-name"
            className="input input--sm"
            autoComplete="cc-name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && (
            <p className="field__error" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="card-expiry" className="field__label">
            Expiry (MM/YY)
          </label>
          <input
            id="card-expiry"
            className="input input--sm"
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM/YY"
            aria-invalid={!!errors.expiry}
            {...expiry}
            onChange={(e) => {
              e.target.value = formatExpiry(e.target.value);
              expiry.onChange(e);
            }}
          />
          {errors.expiry && (
            <p className="field__error" role="alert">
              {errors.expiry.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="card-cvv" className="field__label">
            CVV
          </label>
          <input
            id="card-cvv"
            className="input input--sm"
            type="password"
            inputMode="numeric"
            autoComplete="cc-csc"
            maxLength={4}
            aria-invalid={!!errors.cvv}
            {...register("cvv")}
          />
          {errors.cvv && (
            <p className="field__error" role="alert">
              {errors.cvv.message}
            </p>
          )}
        </div>
      </div>

      <button type="submit" className="btn btn--brand btn--lg" disabled={busy}>
        {busy ? "PROCESSING…" : `PAY ${formatPrice(amount)}`}
      </button>
    </form>
  );
}
