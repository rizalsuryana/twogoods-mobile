export interface ProductImage {
  id: number;
  imageUrl: string;
}

export type ProductCondition = "NEW" | "USED";

export type Category =
  | "Baby"
  | "Child"
  | "Unisex"
  | "Men"
  | "Women"
  | "Shirt"
  | "Pants"
  | "Accessory";

export interface Product {
  id: number;
  merchantId: number;
  name: string;
  description: string;
  price: number;
  categories: Category[];
  color: string;
  condition: ProductCondition;
  images: ProductImage[];
  available: boolean;
}

export interface ProductResponse {
  data: Product[];
  last: boolean;
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  first: boolean;
  numberOfElements: number;
  empty: boolean;
}

export interface ProductParams {
  page?: number;
  pageSize?: number;
  sortDir?: "asc" | "desc";
}

export interface CreateProductPayload {
  name: string;
  description: string;
  categories: Category[];
  condition: ProductCondition;
  price: number;
}
