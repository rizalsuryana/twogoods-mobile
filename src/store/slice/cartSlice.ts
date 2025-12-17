import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { toggleTheme } from "./themeSlice";
import { CategoryType } from "../../types/utils.type";

export type CartItems = {
  id: number;
  merchantEmail: string;
  merchantId: number;
  merchantName: string;
  merchantPhoto: string | null;
  price: number;
  productCategories: CategoryType[];
  productId: number;
  productImage: string | null;
  productName: string;
};

interface CartState {
  items: CartItems[];
  totalItems: number;
}

const initialState: CartState = {
  items: [],
  totalItems: 0,
};

const calculateTheTotal = (items: CartItems[]) => ({
  totalItems: items.length,
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action: PayloadAction<CartItems[]>) => {
      state.items = action.payload;

      const totals = calculateTheTotal(action.payload);

      state.totalItems = totals.totalItems;
    },

    removeItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);

      const totals = calculateTheTotal(state.items);

      state.totalItems = totals.totalItems;
    },

    clearCart: (state) => {
      state.items = [];
      state.totalItems = 0;
    },
  },
});

export const { clearCart, removeItem, setCart } = cartSlice.actions;

export default cartSlice.reducer;
