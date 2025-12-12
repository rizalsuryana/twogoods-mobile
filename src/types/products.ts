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
  images: string[];
  available: boolean;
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
};
