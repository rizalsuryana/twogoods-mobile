export type LoginForm = {
  email: string;
  password: string;
};

export type Role = "customer" | "merchant";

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
  role: string;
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
