import { api } from "./api";

export const getMerchantOrders = async ({
  page = 0,
  size = 10,
  search = "",
  status = "",
}) => {
  const params = new URLSearchParams();

  params.append("page", page.toString());
  params.append("size", size.toString());

  if (search) params.append("search", search);
  if (status && status !== "ALL") params.append("status", status);

  const res = await api.get(`/transactions/merchant?${params.toString()}`);

  return {
    data: res.data.data.data, // LIST
    paging: res.data.data.paging, // PAGING
  };
};
