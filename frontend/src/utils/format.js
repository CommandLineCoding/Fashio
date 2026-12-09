const inr = new Intl.NumberFormat("en-IN");

export const formatPrice = (amount) => `₹${inr.format(amount)}`;

export const pluralize = (count, noun) =>
  `${count} ${count === 1 ? noun : `${noun}s`}`;
