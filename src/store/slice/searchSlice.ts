import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type HistoryItems = {
  value: string;
};

interface SearchState {
  history: HistoryItems[];
}

const initialState: SearchState = {
  history: [],
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    addHistorySearch: (state, action: PayloadAction<HistoryItems[]>) => {
      state.history = action.payload;
    },

    clearHistorySearch: (state) => {
      state.history = [];
    },
  },
});

export const { addHistorySearch, clearHistorySearch } = searchSlice.actions;

export default searchSlice.reducer;
