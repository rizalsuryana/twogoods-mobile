import { api } from "./api";

export const getCustomerTransactions = async () => {
  const res = await api.get("/transactions/me");
  return res.data.data.data;
};

export const getCustomerOrderDetail = async (id: number) => {
  const res = await api.get(`/transactions/${id}`);
  return res.data.data;
};

export const requestCancelOrder = async (id: number) => {
  const res = await api.post(`/transactions/${id}/request-cancel`);
  return res.data.data;
};

export const confirmOrderReceived = async (id: number) => {
  const res = await api.post(`/transactions/${id}/confirm-received`);
  return res.data.data;
};

export const requestReturnOrder = async (id: number) => {
  const res = await api.post(`/transactions/${id}/request-return`);
  return res.data.data;
};
