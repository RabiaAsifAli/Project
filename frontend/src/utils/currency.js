export const formatPKR = (amount) => {
  const value = Number(amount || 0);
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
};
