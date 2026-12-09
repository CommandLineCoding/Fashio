import { friendlyError } from "../utils/errors";
import { cardBrand, digitsOnly } from "../features/checkout/utils/card";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const DECLINE_TEST_CARD = "4000000000000002";

// Stand-in for a payment gateway (Stripe/Razorpay). It validates nothing
// beyond what the form already did and never stores card details: only a
// short label such as "Visa ending 4242" is returned for the order.
export async function processPayment({ method, card, upiId }) {
  await delay(900);

  if (method === "card") {
    const digits = digitsOnly(card.number);
    if (digits === DECLINE_TEST_CARD) {
      throw friendlyError("Your card was declined. Try a different card.");
    }
    return {
      method,
      label: `${cardBrand(card.number)} card ending ${digits.slice(-4)}`,
    };
  }
  if (method === "upi") return { method, label: `UPI (${upiId})` };
  return { method: "cod", label: "Cash on delivery" };
}
