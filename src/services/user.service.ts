import { api } from "./api";

export async function getMerchants(page = 0, size = 50) {
  const res = await api.get("/users", { params: { page, size } });

  return res.data.data;
}
