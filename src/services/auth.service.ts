import { LoginForm, LoginResponse, RegisterForm } from "../types/auth";
import { api } from "./api";
import { storage } from "../utils/storage";

export async function login(
  credentials: LoginForm,
  theRole: "customer" | "merchant"
): Promise<LoginResponse> {
  const res = await api.post("/auth/login", credentials);

  const data = res?.data?.data;
<<<<<<< HEAD
  if (!data) {
    throw new Error("Login failed: missing data field in response");
  }

  if (!data.user) {
    throw new Error("Login failed: user object missing in response");
  }
=======
  if (!data) throw new Error("Login failed: missing data");
>>>>>>> 104cfa2f0fa49df94e7b8aa60914173d0c088d87

  const { accessToken, user, tokenType } = data;

  // MAP ROLE
  if (user.role === "ROLE_CUSTOMER") user.role = "customer";
  if (user.role === "ROLE_MERCHANT") user.role = "merchant";

  // VALIDATE ROLE
  if (user.role !== theRole) {
    throw new Error(
      `You cannot login because the account is registered as ${user.role}.`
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
