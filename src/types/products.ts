import { CategoryType, ConditionType } from "./utils.type";

export type Product = {
  id: number;
  merchantId: number;
  name: string;
  description: string;
  price: number;
  categories: CategoryType[];
  color: string;
  condition: ConditionType;
  images: ProductImage[];
  available: boolean;
};

export type ProductImage = {
  id: number;
  imageUrl: string;
};

export type ProductResponse = {
  data: Product[];
  last: boolean;
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  first: boolean;
  numberOfElements: number;
  empty: boolean;
};

export type ProductParams = {
  page?: number;
  pageSize?: number;
  sortDir?: "asc" | "desc";
  search?: string;
  categories?: CategoryType[];
  minPrice?: number;
  maxPrice?: number;
  condition?: ConditionType;
  isAvaiable?: boolean;
};
