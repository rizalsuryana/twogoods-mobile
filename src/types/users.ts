import { Role } from "./auth";
import { MerchantStatus } from "./merchant";
import { Product } from "./products";

export type User = {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: Role;
  userId: number;
  profilePicture?: string | null;
  merchantProfile?: MerchantProfile | null;
  merchantStatus?: MerchantStatus | null;
  customerProfile?: CustomerProfile | null;
};

export interface MerchantProfile {
  id: number;
  rating: number;
  totalReviews: number;
  location: string;
  fullName: string;
  email: string;
  profilePicture: string | null;
  role: "MERCHANT";
  merchantStatus: MerchantStatus;
  products: Product[];
}

export interface CustomerProfile {
  customerId: 1;
  fullName: string;
  email: string;
  profilePicture?: string | null;
  role: "CUSTOMER";
}

export interface Paging {
  page: number;
  rowsPerPage: number;
  totalRows: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface MerchantListAllResponse {
  status: {
    code: number;
    description: string;
  };
  data: MerchantProfile[];
}

export interface MerchantDetailResponse {
  status: {
    code: number;
    description: string;
  };
  data: MerchantProfile;
}
