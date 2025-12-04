export type LoginForm = {
  email: string;
  password: string;
};

type Role = "customer" | "merchant";

export type RegisterForm = {
  email: string;
  password: string;
  confirm: string;
  fullName: string;
  // profilePicture: string;
  location: string;
  role: Role;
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
