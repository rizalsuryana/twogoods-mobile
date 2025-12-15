import { LoginForm, LoginResponse, RegisterForm } from "../types/auth";
import { api } from "./api";
import { storage } from "../utils/storage";

export async function login(
  credentials: LoginForm,
  theRole: "customer" | "merchant"
): Promise<LoginResponse> {
  const res = await api.post("/auth/login", credentials);
  console.log("DEBUG LOGIN RESPONSE:", JSON.stringify(res.data, null, 2));

  const data = res?.data?.data;
  if (!data) {
    console.log("DEBUG LOGIN RESPONSE:", res.data);
    throw new Error("Login failed: missing data field in response");
  }

  if (!data.user) {
    console.log("DEBUG LOGIN RESPONSE:", res.data);
    throw new Error("Login failed: user object missing in response");
  }

  const { accessToken, user, tokenType } = data;
  console.log("USER LOGIN DATA:", JSON.stringify(user, null, 2));

  if (user.role === "ROLE_CUSTOMER") user.role = "customer";
  if (user.role === "ROLE_MERCHANT") user.role = "merchant";

  if (user.role !== theRole) {
    throw new Error(
      `You cannot login because the account is registered as ${user.role}.`
    );
  }

  await storage.saveToken(`${tokenType} ${accessToken}`);
  await storage.saveUser(user);

  return data;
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
    // console.log("DEBUG REGISTER LOGIN RESPONSE:", resLogin.data);
    throw new Error("Register succeeded but login failed: missing data");
  }

  return data;
}
