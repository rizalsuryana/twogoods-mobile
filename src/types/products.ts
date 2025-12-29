import { CategoryType, ConditionType } from "./utils.type";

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
  condition: ConditionType;
  images: ProductImage[];
  isAvailable: boolean;
}

export type ProductImage = {
  id: number;
  imageUrl: string;
};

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
  search?: string;
  categories?: CategoryType[];
  minPrice?: number;
  maxPrice?: number;
  condition?: ConditionType;
  isAvaiable?: boolean;
}

// die edit
export type EditProductForm = {
  name: string;
  description: string;
  color: string;
  price: string;
  condition: ProductCondition;
  categories: Category[];
  isAvailable: boolean;
  images: {
    uri: string;
    fileName?: string | null;
    type?: string;
    existing?: boolean;
  }[];
};

