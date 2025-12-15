import { TransactionResponse } from "../types/transaction";
import { api } from "./api";

export const getMerchantOrders = async (): Promise<TransactionResponse[]> => {
  const res = await api.get("/transactions/merchant");
  return res.data.data;
};
