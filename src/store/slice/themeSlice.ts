import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark';

interface ThemeState {
  mode: ThemeMode;
}

const initialState: ThemeState = {
  mode: 'light',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
    },
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
    },
  },
});

export const { setTheme, toggleTheme } = themeSlice.actions;

export const loadThemeFromStorage = () => async (dispatch: any) => {
  try {
    const savedTheme = await AsyncStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      dispatch(setTheme(savedTheme));
    }
  } catch (error) {
    console.error('Error loading theme:', error);
  }
};

export const saveThemeToStorage = (theme: ThemeMode) => async (dispatch: any) => {
  try {
    await AsyncStorage.setItem('theme', theme);
    dispatch(setTheme(theme));
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

export default themeSlice.reducer;
