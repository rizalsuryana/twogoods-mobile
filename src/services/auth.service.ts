import { LoginForm, LoginResponse, RegisterForm } from "../types/auth";
import { api } from "./api";
import { storage } from "../utils/storage";

export async function login(
  credentials: LoginForm,
  theRole: "CUSTOMER" | "MERCHANT"
): Promise<LoginResponse> {
  const res = await api.post("/auth/login", credentials);
  

  const data = res?.data?.data;
  if (!data) {
    throw new Error("Login failed: missing data field in response");
  }

  if (!data.user) {
    throw new Error("Login failed: user object missing in response");
  }

  const { accessToken, user, tokenType } = data;

  // MAP ROLE
  if (user.role === "ROLE_CUSTOMER") user.role = "CUSTOMER";
  if (user.role === "ROLE_MERCHANT") user.role = "MERCHANT";

  // VALIDATE ROLE
  if (user.role !== theRole) {
    const role = user.role.toLocaleLowerCase();
    throw new Error(
      `You cannot login because the account is registered as ${role}.`
    );
  }

  // SAVE TOKEN
  await storage.saveToken(`${tokenType} ${accessToken}`);
  await storage.saveUser(user);

  return data;
}

export async function getCurrentUser() {
  return await storage.getUser();
}

export async function logout(): Promise<void> {
  await storage.clearAuth();
}

export async function register(
  credentials: RegisterForm,
  theRole: "CUSTOMER" | "MERCHANT"
): Promise<LoginResponse> {
  let res = null;

  if (theRole === "CUSTOMER") {
    res = await api.post("auth/register/customer", credentials);
  } else {
    res = await api.post("auth/register/merchant", credentials);
  }

  const dataLogin: LoginForm = {
    email: res.data.data.email,
    password: credentials.password,
  };

  const resLogin = await api.post("auth/login", dataLogin);

  const data = resLogin?.data?.data;
  if (!data) {
    throw new Error("Register succeeded but login failed: missing data");
  }

  return data;
}
