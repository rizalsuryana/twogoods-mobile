import { Role } from "./auth";
import { MerchantStatus } from "./merchant";
import { Product } from "./products";

// USER

export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: Role;
  profilePicture?: string | null;
  merchantProfile?: MerchantProfile | null;
  customerProfile?: CustomerProfile | null;
}

// MERCHANT PROFILE

export interface MerchantProfile {
  id: number;
  role: "MERCHANT";

  fullName: string;
  email: string;
  location: string;

  // KTP & verification
  nik: string;
  ktpPhoto: string | null;
  isVerified: "ACCEPTED" | "PENDING" | "REJECTED" | "NEW";
  rejectReason: string | null;

  // Rating
  rating: number | null;
  totalReviews: number | null;

  // Profile picture
  profilePicture: string | null;

  // Products
  products: Product[];
}

// CUSTOMER PROFILE

export interface CustomerProfile {
  customerId: number;
  fullName: string;
  email: string;
  profilePicture?: string | null;
  role: "CUSTOMER";
}

// PAGING

export interface Paging {
  page: number;
  rowsPerPage: number;
  totalRows: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

// API RESPONSES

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

export interface MeResponse {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: string;
  profilePicture: string | null;
  merchantProfile: MerchantProfile | null;
  customerProfile: CustomerProfile | null;
}

export interface CustomerProfile {
  id: number;
  fullName: string;
  phoneNumber: string;
  location: string | null;
}
