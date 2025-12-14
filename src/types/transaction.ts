export type OrderStatus =
  | "PENDING"
  | "PAID"
  | "SHIPPED"
  | "COMPLETED"
  | "CANCELED";

export interface TransactionItemResponse {
  id: number;
  productId: number;
  productName: string;
  price: number;
  quantity: number;
}

export interface TransactionResponse {
  id: number;
  orderId: string;
  customerId: number;
  merchantId: number;
  status: OrderStatus;
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
  midtransSnapResponse: any;
  items: TransactionItemResponse[];
}
