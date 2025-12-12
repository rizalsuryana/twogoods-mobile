import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MerchantProfile } from "../../types/users";

interface MerchantState {
  listMerchant: Omit<MerchantProfile, "products">[] | null;
}

const initialState: MerchantState = {
  listMerchant: null,
};

const merchantSlice = createSlice({
  name: "merchant",
  initialState,
  reducers: {
    setMerchants: (state, action: PayloadAction<MerchantProfile[]>) => {
      state.listMerchant = action.payload.map((m) => {
        const { products, ...merchantInfo } = m;
        return merchantInfo;
      });
    },

    setMerchant: (state, action: PayloadAction<MerchantProfile>) => {
      if (!state.listMerchant) state.listMerchant = [];

      const { products, ...merchantInfo } = action.payload;

      const index = state.listMerchant.findIndex(
        (m) => m.id === merchantInfo.id
      );

      if (index >= 0) {
        state.listMerchant[index] = merchantInfo;
      } else {
        state.listMerchant.push(merchantInfo);
      }
    },
  },
});

export const { setMerchants, setMerchant } = merchantSlice.actions;
export default merchantSlice.reducer;
