import { z } from "zod";

export const ADDRESS_LABELS = ["Home", "Work", "Other"];

export const addressSchema = z.object({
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
  label: z.enum(ADDRESS_LABELS),
});
