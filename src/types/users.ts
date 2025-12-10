import { Role } from "./auth";
import { Product } from "./products";

export type UserMerchant = {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: Role;
  profilePicture: string | null;
  merchantProfile: {
    id: number;
    rating: number;
    location: string;
    fullName: string;
    email: string;
    profilePicture: string | null;
    role: "MERCHANT";
    products: Product[];
  } | null;
};
