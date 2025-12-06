export type LoginForm = {
  email: string;
  password: string;
};

type Role = "customer" | "merchant";

export type RegisterForm = {
  email: string;
  password: string;
  confirmPassword: string;
  location: string;
  role: string;
  fullName?: string;
  nik?: string;
  merchantName?: string;
  birthdate?: string;
};

export type User = {
  userId: string;
  role: string;
  email: string;
  name: string;
  profilePicture: string;
  location: string;
};

export type LoginResponse = {
  token: string;
  customer: User;
};
