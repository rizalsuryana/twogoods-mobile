import axios from "axios";
import { storage } from "../utils/storage";
import { API_BASE_URL } from "@env";
import { store } from "../store/store";
import { setLogout } from "../store/slice/authSlice";
import { Alert } from "react-native";

export const api = axios.create({
  baseURL: API_BASE_URL || "https://api.2goods.store/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// REQUEST INTERCEPTOR
api.interceptors.request.use(
  async (config) => {
    const token = await storage.getToken();
    if (token) config.headers.Authorization = token;
    return config;
  },
  (error) => Promise.reject(error)
);

let isTokenExpired = false;

// RESPONSE INTERCEPTOR (FINAL, SATU SAJA)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      console.log("Token expired. Logging out user...");

      if (!isTokenExpired) {
        isTokenExpired = true;

        Alert.alert(
          "Session Expired",
          "Your login session has expired. Please login again.",
          [
            {
              text: "OK",
              onPress: () => {
                isTokenExpired = false;
              },
            },
          ]
        );
      }

      await clearApiToken();
      store.dispatch(setLogout());
    }

    return Promise.reject(error);
  }
);

export const setApiToken = async (token: string) => {
  await storage.saveToken(token);
};

export const clearApiToken = async () => {
  await storage.clearAuth();
};
