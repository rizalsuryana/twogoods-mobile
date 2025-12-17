export type OrderStatus =
  | "PENDING"
  | "PAID"
  | "PACKING"
  | "SHIPPED"
  | "DELIVERING"
  | "COMPLETED"
  | "CANCELED"
  | "RETURNED";

export interface TransactionItemResponse {
  id: number;
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  productImage: string;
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
  customerCancelRequest: boolean;
  merchantCancelConfirm: boolean;
  customerReturnRequest: boolean;
  merchantReturnConfirm: boolean;
  items: TransactionItemResponse[];
}
