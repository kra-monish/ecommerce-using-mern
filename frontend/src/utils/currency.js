export const formatPrice = (value) => {
  const amount = Number(value || 0).toLocaleString('en-IN');
  return `\u20B9${amount}`;
};
