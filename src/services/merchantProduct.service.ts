import { api } from "./api";

interface MerchantProductParams {
  merchantId: number;
  page?: number;
  size?: number;
  search?: string;
  category?: string;
  available?: string;
}

export const getMerchantProducts = async ({
  merchantId,
  page = 0,
  size = 10,
  search = "",
  category = "",
  available = "",
}: MerchantProductParams) => {
  const res = await api.get(`/products/merchant/${merchantId}`, {
    params: { page, size, search, category, available },
  });

  return res.data.data; // { data: [...], paging: {...} }
};
