import { apiClient } from "./api";

export type MerchantProductRequest = {
  name: string;
  price: number;
  description: string;
};

export type MerchantProductResponse = {
  id: number;
  name: string;
  price: number;
  description: string;
};

export async function getMerchantProducts(): Promise<MerchantProductResponse[]> {
  const res = await apiClient.get("/products/merchant");
  return res.data.data;
}

export async function getProductById(
  id: number
): Promise<MerchantProductResponse> {
  const res = await apiClient.get(`/products/${id}`);
  return res.data.data;
}

export async function createProduct(
  payload: MerchantProductRequest
): Promise<MerchantProductResponse> {
  const res = await apiClient.post("/products", payload);
  return res.data.data;
}

export async function updateProduct(
  id: number,
  payload: MerchantProductRequest
): Promise<MerchantProductResponse> {
  const res = await apiClient.put(`/products/${id}`, payload);
  return res.data.data;
}

export async function deleteProduct(id: number): Promise<void> {
  await apiClient.delete(`/products/${id}`);
}
