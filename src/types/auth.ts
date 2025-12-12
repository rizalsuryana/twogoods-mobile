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

export type User = {
  userId: string;
  role: Role;
  email: string;
  name: string;
  profilePicture: string;
  location: string;
};

export type LoginResponse = {
  accessToken: string;
  tokenType: string;
  user: User;
};
