import { ApiResponse } from "../types/global.response.types";
import { Product, ProductResponse, ProductParams } from "../types/products";
import { MerchantProfile } from "../types/users";
import { api } from "./api";

export async function getProducts(
  params: ProductParams = {}
): Promise<ProductResponse> {
  const { page = 0, pageSize = 10, sortDir = "desc" } = params;

  const res = await api.get("/products", {
    params: { page, size: pageSize, sortDir, isAvailable: true },
  });

  return res.data;
}

export async function getProductById(id: number): Promise<Product> {
  const res = await api.get(`/products/${id}`);
  return res.data.data;
}

export async function getProductsByMerchantId(
  id: number
): Promise<MerchantProfile> {
  const res = await api.get<ApiResponse<MerchantProfile>>(
    `/merchant-profiles/${id}`
  );

  return res.data.data;
}

export async function getProductsWithSearch(params: ProductParams = {}) {
  const { page = 0, pageSize = 10, sortDir = "desc", search } = params;
  const res = await api.get("/products", {
    params: {
      page,
      size: pageSize,
      sortDir,
      isAvailable: true,
      search: search,
    },
  });

  return res.data.data;
}

export async function getProductsWithCategory(params: ProductParams = {}) {
  const { page = 0, pageSize = 10, sortDir = "desc", categories } = params;
  const res = await api.get("/products", {
    params: {
      page,
      size: pageSize,
      sortDir,
      isAvailable: true,
      categories,
    },
  });

  console.log("ini res : ", res.data.data);

  return res.data.data;
}
