export type Product = {
  id: string;
  productName: string;
  stock: number;
  productPrice: number;
};

export type ProductListResponse = {
  data: Product[],
  page: number,
  pageSize: number,
  totalItems: number,
  totalPages: number
}

export type ProductParams = {
  page?: number,
  pageSize?: number,
  sortDir?: "asc" | "desc";
}

export type UpdateProductRequest = {
  id: string;
  productName: string;
  productPrice: number;
  stock: number;
}

export type CartItem = {
  product: Product;
  quantity: number;
}

export type TransactionItem = {
  productId: string;
  quantity: number;
}

export type CreateTransactionRequest = {
  items: TransactionItem[];
}

// Backend raw response types
export type BackendTransactionDetail = {
  id: string;
  product: {
    id: string;
    productName: string;
    stock: number;
    productPrice: number;
  };
  quantity: number;
  priceSell: number;
}

export type BackendTransactionResponse = {
  id: string;
  transactionDate: string;
  customer: {
    id: string;
    fullname: string;
    birthdate: string;
    address: string;
    phoneNumber: string;
    email: string;
    password: string;
    role: string;
  };
  transactionDetail: BackendTransactionDetail[];
}

export type BackendTransactionHistoryResponse = {
  data: BackendTransactionResponse[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

// UI-friendly transformed types
export type TransactionResponse = {
  id: string;
  customerId: string;
  transactionDate: string;
  items?: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  totalAmount?: number;
}

export type TransactionHistoryParams = {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortDir?: "asc" | "desc";
}

export type TransactionHistoryResponse = {
  data: TransactionResponse[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}