export type MerchantStatus = "ACCEPTED" | "PENDING" | "REJECTED" | "NEW";

export interface Merchant {
  id: number;
  fullName: string;
  profilePicture: string | null;
  location: string | null;
  merchantStatus: MerchantStatus;
}
