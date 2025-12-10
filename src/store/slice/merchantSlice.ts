import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserMerchant } from "../../types/users";

interface MerchantState {
  listMerchant: UserMerchant[] | null;
}

const initialState: MerchantState = {
  listMerchant: null,
};

const merchantSlice = createSlice({
  name: "merchant",
  initialState,
  reducers: {
    setMerchants(state, action: PayloadAction<UserMerchant[]>) {
      state.listMerchant = action.payload;
    },
  },
});

export const { setMerchants } = merchantSlice.actions;
export default merchantSlice.reducer;
