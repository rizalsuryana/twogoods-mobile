import { api } from "./api";

export const getOrderDetail = async (id: number) => {
  const res = await api.get(`/transactions/${id}`);
  return res.data.data;
};

export const merchantConfirmCancel = async (id: number) => {
  const res = await api.post(`/transactions/${id}/confirm-cancel`);
  return res.data.data;
};

export const merchantRejectCancel = async (id: number) => {
  const res = await api.post(`/transactions/${id}/reject-cancel`);
  return res.data.data;
};

export const merchantConfirmReturn = async (id: number) => {
  const res = await api.post(`/transactions/${id}/confirm-return`);
  return res.data.data;
};

export const merchantRejectReturn = async (id: number) => {
  const res = await api.post(`/transactions/${id}/reject-return`);
  return res.data.data;
};

export const updateOrderStatus = async (id: number, status: string) => {
  const res = await api.put(`/transactions/${id}/status?status=${status}`);
  return res.data.data;
};
