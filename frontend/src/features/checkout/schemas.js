import { z } from "zod";
import { digitsOnly, isExpiryValid, passesLuhn } from "./utils/card";

export const cardSchema = z.object({
  number: z.string().refine((v) => passesLuhn(v), "Enter a valid card number"),
  name: z.string().trim().min(2, "Enter the name on the card"),
  expiry: z
    .string()
    .refine((v) => isExpiryValid(v), "Enter a valid expiry (MM/YY)"),
  cvv: z
    .string()
    .refine(
      (v) => /^\d{3,4}$/.test(digitsOnly(v)),
      "Enter the 3 or 4 digit CVV",
    ),
});

export const upiSchema = z.object({
  upiId: z
    .string()
    .trim()
    .regex(/^[\w.-]{2,}@[a-zA-Z]{2,}$/, "Enter a valid UPI ID, e.g. name@bank"),
});
