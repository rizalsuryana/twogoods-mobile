import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../../types/users";

interface AuthState {
  isLogin: boolean;
  user: User | null;
  role: "customer" | "merchant" | null;
}

const initialState: AuthState = {
  isLogin: false,
  user: null,
  role: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLogin(state, action: PayloadAction<any>) {
      state.isLogin = true;
      state.user = action.payload.user;
      state.role = action.payload.user.role;
    },
    setLogout(state) {
      state.isLogin = false;
      state.user = null;
      state.role = null;
    },
  },
});

export const { setLogin, setLogout } = authSlice.actions;
export default authSlice.reducer;
