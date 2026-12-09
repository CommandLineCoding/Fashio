import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import CartSummary from "../features/cart/components/CartSummary";
import { clearBag } from "../features/cart/store/bagSlice";
import { selectBagLines, summarize } from "../features/cart/store/selectors";
import AddressStep from "../features/checkout/components/AddressStep";
import CheckoutStepper from "../features/checkout/components/CheckoutStepper";
import PaymentStep from "../features/checkout/components/PaymentStep";
import ReviewStep from "../features/checkout/components/ReviewStep";
import { placeOrder } from "../features/checkout/store/ordersSlice";
import { buildOrder } from "../features/checkout/utils/orders";
import { useToast } from "../features/notifications/useToast";

const STEPS = ["Address", "Review", "Payment"];
const HEADINGS = ["Delivery address", "Review your order", "Payment"];

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const lines = useSelector(selectBagLines);
  const totals = summarize(lines);
  const toast = useToast();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState(null);
  const [placed, setPlaced] = useState(false);

  // Move focus to the step heading when the step changes (not on first load).
  const headingRef = useRef(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  if (!lines.length && !placed) return <Navigate to="/cart" replace />;

  // TODO: send to the orders API once it exists; for now orders live in the
  // client store so the flow can be demoed end to end.
  const finish = (payment) => {
    const order = buildOrder({ lines, address, payment, totals });
    setPlaced(true);
    dispatch(placeOrder(order));
    dispatch(clearBag());
    toast.success("Order placed successfully!");
    navigate(`/order/${order.id}`, { replace: true });
  };

  return (
    <div className="container page">
      <h1 className="page-title">Checkout</h1>
      <CheckoutStepper steps={STEPS} current={step} onStepClick={setStep} />

      <div className="cart">
        <section className="panel" aria-labelledby="step-heading">
          <h2 id="step-heading" ref={headingRef} tabIndex={-1}>
            {HEADINGS[step]}
          </h2>

          {step === 0 && (
            <AddressStep
              initialAddress={address}
              onContinue={(chosen) => {
                setAddress(chosen);
                setStep(1);
              }}
            />
          )}
          {step === 1 && (
            <ReviewStep
              address={address}
              lines={lines}
              onChangeAddress={() => setStep(0)}
              onBack={() => setStep(0)}
              onContinue={() => setStep(2)}
            />
          )}
          {step === 2 && (
            <PaymentStep
              total={totals.total}
              onBack={() => setStep(1)}
              onPaid={finish}
            />
          )}
        </section>

        <CartSummary totals={totals} />
      </div>
    </div>
  );
}
