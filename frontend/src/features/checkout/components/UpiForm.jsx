import { useForm } from "react-hook-form";
import FormAlert from "../../../components/FormAlert";
import { zodResolver } from "../../../utils/zodResolver";
import { formatPrice } from "../../../utils/format";
import { upiSchema } from "../schemas";

export default function UpiForm({ amount, busy, error, onPay }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(upiSchema) });

  return (
    <form
      onSubmit={handleSubmit(({ upiId }) => onPay({ upiId }))}
      noValidate
      className="widget"
    >
      <FormAlert message={error} />
      <label htmlFor="upi-id" className="field__label">
        UPI ID
      </label>
      <input
        id="upi-id"
        className="input input--sm"
        placeholder="name@bank"
        autoComplete="off"
        aria-invalid={!!errors.upiId}
        {...register("upiId")}
      />
      {errors.upiId && (
        <p className="field__error" role="alert">
          {errors.upiId.message}
        </p>
      )}
      <button type="submit" className="btn btn--brand btn--lg" disabled={busy}>
        {busy ? "PROCESSING…" : `PAY ${formatPrice(amount)}`}
      </button>
    </form>
  );
}
