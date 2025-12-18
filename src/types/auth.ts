import { User } from "./users";

export type LoginForm = {
  email: string;
  password: string;
};

export type Role = "CUSTOMER" | "MERCHANT";

export type RegisterForm = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  location?: string;
  nik?: string;
};

export type LoginResponse = {
  accessToken: string;
  tokenType: string;
  user: User;
};
