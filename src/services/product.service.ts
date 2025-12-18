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
      categories: categories,
    },
  });

  return res.data.data;
}

// create

export const createProduct = async (payload: {
  name: string;
  description: string;
  categories: string[];
  condition: string;
  price: number;
  color: string;
}) => {
  const res = await api.post("/products", payload);
  return res.data.data;
};

// upload multy
export const uploadProductImages = async (productId: number, images: any[]) => {
  const form = new FormData();

  images.forEach((img) => {
    form.append("files", {
      uri: img.uri,
      name: img.fileName ?? `image-${Date.now()}.jpg`,
      type: img.type ?? "image/jpeg",
    } as any);
  });

  const res = await api.post(
    `/products/${productId}/upload-multi-images`,
    form,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data.data;
};

// ai
export const suggestPrice = async (payload: {
  name: string;
  description: string;
  categories: string[];
  condition: string;
}) => {
  const res = await api.post("/products/suggest-price", payload);
  return res.data.data; // recommendedPrice, minRange, maxRange, reasoning
};

//*new last fiture finpro
// edit / update
export const updateProduct = async (
  id: number,
  payload: {
    name: string;
    description: string;
    price: number;
    categories: string[];
    color: string;
    isAvailable: boolean;
    condition: string;
  }
) => {
  const res = await api.put(`/products/${id}`, payload);
  return res.data.data;
};
