import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./slice/uiSlice";
import themeReducer from "./slice/themeSlice";
import authReducer from "./slice/authSlice";
import merchantReducer from "./slice/merchantSlice";
import cartReducer from "./slice/cartSlice";
import searchReducer from "./slice/searchSlice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    theme: themeReducer,
    auth: authReducer,
    merchant: merchantReducer,
    cart: cartReducer,
    search: searchReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
