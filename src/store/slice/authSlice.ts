// import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { User, Role } from "../../types/auth";

// interface AuthState {
//   isLogin: boolean;
//   role: Role | null;
//   token: string | null;
//   me: User | null;
// }

// const initialState: AuthState = {
//   isLogin: false,
//   role: null,
//   token: null,
//   me: null,
// };

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     setLogin(
//       state,
//       action: PayloadAction<{ token: string; role: Role; me: User }>
//     ) {
//       state.isLogin = true;
//       state.token = action.payload.token;
//       state.role = action.payload.role;
//       state.me = action.payload.me;
//     },
//     setLogout(state) {
//       state.isLogin = false;
//       state.role = null;
//       state.token = null;
//       state.me = null;
//     },
//     setMe(state, action: PayloadAction<User>) {
//       state.me = action.payload;
//     },
//     updateMePartial(state, action: PayloadAction<Partial<User>>) {
//       if (!state.me) return;

//       const currentMe = state.me as User;
//       let newProfilePicture: string | null = currentMe.profilePicture ?? null;

//       if ("profilePicture" in action.payload) {
//         const pic = action.payload.profilePicture;
//         newProfilePicture = pic ? `${pic}?t=${Date.now()}` : null;
//       }

//       state.me = {
//         ...currentMe,
//         ...action.payload,
//         profilePicture: newProfilePicture,
//       } as User;

//       if (state.me.merchantProfile) {
//         state.me.merchantProfile = {
//           ...state.me.merchantProfile,
//           fullName: action.payload.name ?? state.me.merchantProfile.fullName,
//           email: action.payload.email ?? state.me.merchantProfile.email,
//           profilePicture: newProfilePicture,
//         };
//       }
//     },
//   },
// });

// export const { setLogin, setLogout, setMe, updateMePartial } =
//   authSlice.actions;
// export default authSlice.reducer;
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User, Role } from "../../types/auth";

interface AuthState {
  isLogin: boolean;
  role: Role | null;
  token: string | null;
  me: User | null;
}

const initialState: AuthState = {
  isLogin: false,
  role: null,
  token: null,
  me: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLogin(
      state,
      action: PayloadAction<{ token: string; role: Role; me: User }>
    ) {
      state.isLogin = true;
      state.token = action.payload.token;
      state.role = action.payload.role;
      state.me = action.payload.me;
    },

    setLogout(state) {
      state.isLogin = false;
      state.role = null;
      state.token = null;
      state.me = null;
    },

    setMe(state, action: PayloadAction<User>) {
      state.me = action.payload;
    },

    updateMePartial(state, action: PayloadAction<Partial<User>>) {
      if (!state.me) return;

      const currentMe = state.me as User;
      let newProfilePicture: string | null = currentMe.profilePicture ?? null;

      if ("profilePicture" in action.payload) {
        const pic = action.payload.profilePicture;
        newProfilePicture = pic ? `${pic}?t=${Date.now()}` : null;
      }

      state.me = {
        ...currentMe,
        ...action.payload,
        profilePicture: newProfilePicture,
      } as User;

      if (state.me.merchantProfile) {
        state.me.merchantProfile = {
          ...state.me.merchantProfile,
          fullName:
            action.payload.fullName ?? state.me.merchantProfile.fullName,
          email: action.payload.email ?? state.me.merchantProfile.email,
          profilePicture: newProfilePicture,
        };
      }
    },
  },
});

export const { setLogin, setLogout, setMe, updateMePartial } =
  authSlice.actions;

export default authSlice.reducer;
