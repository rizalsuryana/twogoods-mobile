import { Product, ProductResponse, ProductParams } from "../types/products";
import { api } from "./api";

export async function getProducts(
  params: ProductParams = {}
): Promise<ProductResponse> {
  const { page = 0, pageSize = 10, sortDir = "desc" } = params;

  const res = await api.get("/products", {
    params: { page, size: pageSize, sortDir },
  });

  return res.data;
}

export async function getProductById(id: string): Promise<Product> {
  const res = await api.get(`/products/${id}`);
  return res.data;
}

export async function getProductsByMerchantId(
  merchantId: string,
  params: ProductParams = {}
): Promise<ProductResponse> {
  const { page = 0, pageSize = 10, sortDir = "desc" } = params;

  const res = await api.get("/products", {
    params: {
      page,
      size: pageSize,
      sortDir,
      merchantId,
    },
  });

  return res.data;
}
