import { Product, ProductListResponse, ProductParams, UpdateProductRequest } from "../types/products";
import { api } from "./api";

export async function getProducts(params:ProductParams = {}): Promise<ProductListResponse> {

    const {
        page= 1,
        pageSize= 10,
        sortDir= "asc"
    } = params;

    const res = await api.get("/products", {params: {page, pageSize, sortDir}})

    return res.data;
}

export async function getProductById(id: string): Promise<Product> {
    const res = await api.get(`/products/${id}`);
    return res.data;
}

export async function updateProduct(data: UpdateProductRequest): Promise<Product> {
    const { id, ...productData } = data;
    const res = await api.put(`/products/${id}`, productData);
    return res.data;
}

export async function deleteProduct(id: string): Promise<void> {
    await api.delete(`/products/${id}`);
}