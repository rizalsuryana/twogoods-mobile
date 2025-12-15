import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { toggleTheme } from "./themeSlice";

export type CartItems = {
  id: number;
  productId: number;
  productName: string;
  price: number;
  merchantId: number;
};

interface CartState {
  items: CartItems[];
  totalItems: number;
  totalPrice: number;
}

const initialState: CartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
};

const calculateTheTotal = (items: CartItems[]) => ({
  totalItems: items.length,
  totalPrice: items.reduce((sum, item) => sum + item.price, 0),
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action: PayloadAction<CartItems[]>) => {
      state.items = action.payload;

      const totals = calculateTheTotal(action.payload);

      state.totalItems = totals.totalItems;
      state.totalPrice = totals.totalPrice;
    },

    addItem: (state, action: PayloadAction<CartItems>) => {
      const exist = state.items.some(
        (item) => item.productId === action.payload.productId
      );

      if (!exist) {
        state.items.push(action.payload);
        const totals = calculateTheTotal(state.items);

        state.totalItems = totals.totalItems;
        state.totalPrice = totals.totalPrice;
      }
    },

    removeItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload
      );

      const totals = calculateTheTotal(state.items);

      state.totalItems = totals.totalItems;
      state.totalPrice = totals.totalPrice;
    },

    clearCart: (state) => {
      state.items = [];
      state.totalItems = 0;
      state.totalPrice = 0;
    },
  },
});

export const { addItem, clearCart, removeItem, setCart } = cartSlice.actions;

export default cartSlice.reducer;
