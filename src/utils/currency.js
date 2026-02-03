// src/utils/currency.js
export const formatXAF = (amount) => {
  return new Intl.NumberFormat('fr-CM', {
    style: 'currency',
    currency: 'XAF'
  }).format(amount);
};
