import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { z } from "zod";
import OrderSummary from "../features/cart/components/OrderSummary";
import { zodResolver } from "../utils/zodResolver";
import { buildOrder } from "../features/checkout/utils/orders";
import { clearBag } from "../features/cart/store/bagSlice";
import { placeOrder } from "../features/checkout/store/ordersSlice";
import { selectBagLines, summarize } from "../features/cart/store/selectors";

const schema = z.object({
  name: z.string().trim().min(2, "Enter the recipient's full name"),
  phone: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Enter a 10-digit mobile number"),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter a 6-digit pincode"),
  address: z.string().trim().min(8, "Enter your house no. and street"),
  city: z.string().trim().min(2, "Enter your city"),
  state: z.string().trim().min(2, "Enter your state"),
});

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", wide: true },
  { name: "phone", label: "Mobile number", autoComplete: "tel-national" },
  { name: "pincode", label: "Pincode", autoComplete: "postal-code" },
  {
    name: "address",
    label: "Address (house no., street, area)",
    autoComplete: "street-address",
    wide: true,
  },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State", autoComplete: "address-level1" },
];

const paymentMethods = [
  { id: "upi", label: "UPI (GPay, PhonePe, Paytm)" },
  { id: "card", label: "Credit / Debit card" },
  { id: "cod", label: "Cash on delivery" },
];

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const lines = useSelector(selectBagLines);
  const totals = summarize(lines);
  const [payment, setPayment] = useState("upi");
  const [placed, setPlaced] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  if (!lines.length && !placed) return <Navigate to="/bag" replace />;

  // TODO: send to the orders API once it exists; for now orders live in the
  // client store so the flow can be demoed end to end.
  const onSubmit = (address) => {
    const order = buildOrder({ lines, address, payment, totals });
    setPlaced(true);
    dispatch(placeOrder(order));
    dispatch(clearBag());
    navigate(`/order/${order.id}`, { replace: true });
  };

  return (
    <div className="container page">
      <h1 className="page-title">Checkout</h1>

      <form
        className="cart"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        id="checkout"
      >
        <div className="checkout__main">
          <section className="panel">
            <h2>Delivery address</h2>
            <div className="form-grid">
              {fields.map((f) => (
                <div key={f.name} className={f.wide ? "form-grid__wide" : ""}>
                  <label htmlFor={f.name} className="field__label">
                    {f.label}
                  </label>
                  <input
                    id={f.name}
                    className="input input--sm"
                    autoComplete={f.autoComplete}
                    aria-invalid={!!errors[f.name]}
                    {...register(f.name)}
                  />
                  {errors[f.name] && (
                    <p className="field__error" role="alert">
                      {errors[f.name].message}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <h2>Payment method</h2>
            <div className="pay">
              {paymentMethods.map((m) => (
                <label
                  key={m.id}
                  className={`pay__opt${payment === m.id ? " is-active" : ""}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === m.id}
                    onChange={() => setPayment(m.id)}
                  />
                  <span>{m.label}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <OrderSummary totals={totals}>
          <button type="submit" className="btn btn--brand btn--lg">
            Confirm order
          </button>
        </OrderSummary>
      </form>
    </div>
  );
}
