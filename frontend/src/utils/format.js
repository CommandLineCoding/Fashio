const inr = new Intl.NumberFormat("en-IN");

export const formatPrice = (amount) => `₹${inr.format(amount)}`;
