// src/hooks/useOrders.js
import { useCollection } from './useCollection';

export const useOrders = () => {
  return useCollection('orders');
};
