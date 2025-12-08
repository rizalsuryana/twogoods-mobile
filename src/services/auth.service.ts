import { LoginForm, LoginResponse, RegisterForm } from "../types/auth";
import { api } from "./api";
import { storage } from "../utils/storage";

export async function login(
  credentials: LoginForm,
  theRole: "customer" | "merchant"
): Promise<LoginResponse> {
  const res = await api.post("/auth/login", credentials);
  const { accessToken, user, tokenType } = res.data.data;

  if (user.role === "ROLE_CUSTOMER") user.role = "customer";
  if (user.role === "ROLE_MERCHANT") user.role = "merchant";

  if (user.role !== theRole) {
    throw new Error(
      `You cannot login because the account is registered as ${user.role}.`
    );
  }

  await storage.saveToken(`${tokenType} ${accessToken}`);
  await storage.saveUser(user);

  return res.data.data;
}

export async function logout(): Promise<void> {
  await storage.clearAuth();
}

export async function getCurrentUser() {
  return await storage.getUser();
}

export async function isAuthenticated(): Promise<boolean> {
  const token = await storage.getToken();
  return !!token;
}

export async function register(
  credentials: RegisterForm,
  theRole: "customer" | "merchant"
): Promise<LoginResponse> {
  let res = null;

  if (theRole === "customer") {
    res = await api.post("auth/register/customer", credentials);
  } else {
    res = await api.post("auth/register/merchant", credentials);
  }

  const dataLogin: LoginForm = {
    email: res.data.data.email,
    password: credentials.password,
  };

  const resLogin = await api.post("auth/login", dataLogin);

  return resLogin.data.data;
}
