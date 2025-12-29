import { api } from "./api";

export const getCart = async () => {
  const res = await api.get(`/cart`);

  return res.data.data;
};

export const addToCart = async (productId: number) => {
  const res = await api.post(`/cart/${productId}`);

  return res.data.data;
};

export const removeFromCart = async (itemId: number) => {
  const res = await api.delete(`/cart/${itemId}`);

  return res.data;
};
