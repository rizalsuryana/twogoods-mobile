import { Product, ProductResponse, ProductParams } from "../types/products";
import { MerchantDetailResponse, MerchantProfile } from "../types/users";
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

export async function getProductById(id: number): Promise<Product> {
  const res = await api.get(`/products/${id}`);
  return res.data.data;
}

export async function getProductsByMerchantId(
  id: number
): Promise<MerchantProfile> {
  const res = await api.get<MerchantDetailResponse>(`/merchant-profiles/${id}`);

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
