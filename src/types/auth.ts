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

export type Customer = {
  id: string;
  fullname: string;
  birthdate: string;
  address: string;
  phoneNumber: string;
  email: string;
  role: string;
};

export type LoginResponse = {
  token: string;
  customer: Customer;
};
