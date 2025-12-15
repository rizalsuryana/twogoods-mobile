import axios from "axios";
import { storage } from "../utils/storage";
import { API_BASE_URL } from "@env";
import { store } from "../store/store";
import { setLogout } from "../store/slice/authSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";

export const api = axios.create({
  baseURL:
    API_BASE_URL || "https://nutant-pottiest-karie.ngrok-free.dev/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

api.interceptors.request.use(
  async (config) => {
    const token = await storage.getToken();
    api.defaults.headers.common["Authorization"] = `${token}`;

    if (token) {
      config.headers.Authorization = `${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

let isTokenExpired = false;

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     const status = error?.response?.status;

//     if (status === 401) {
//       console.log("Token expired. Logging out user...");
//       if (!isTokenExpired) {
//         isTokenExpired = true;

//         Alert.alert(
//           "Session Expired",
//           "Your login session has expired. Please login again.",
//           [
//             {
//               text: "OK",
//               onPress: () => {
//                 isTokenExpired = false;
//               },
//             },
//           ]
//         );
//       }

//       clearApiToken();
//       store.dispatch(setLogout());
//     }

//     return Promise.reject(error);
//   }
// );

export const setApiToken = async (token: string) => {
  await storage.saveToken(token);
};

export const clearApiToken = async () => {
  await storage.clearAuth();
};
