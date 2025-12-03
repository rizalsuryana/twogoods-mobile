import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setTheme, toggleTheme as toggleThemeAction, loadThemeFromStorage, saveThemeToStorage, ThemeMode } from '../store/slice/themeSlice';
import { themes } from '../utils/color-theme';

export const useTheme = () => {
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector((state) => state.theme.mode);
  const systemColorScheme = useColorScheme();

  useEffect(() => {
    dispatch(loadThemeFromStorage());
  }, []);

  const toggleTheme = async () => {
    const newTheme: ThemeMode = themeMode === 'light' ? 'dark' : 'light';
    dispatch(saveThemeToStorage(newTheme));
  };

  const setThemeMode = async (mode: ThemeMode) => {
    dispatch(saveThemeToStorage(mode));
  };

  const currentTheme = themes[themeMode];

  const colors = {
    background: themeMode === 'light' ? '#FFFFFF' : '#1F1F1F',
    card: themeMode === 'light' ? '#FFFFFF' : '#2D2D2D',
    text: themeMode === 'light' ? '#000000' : '#FFFFFF',
    textSecondary: themeMode === 'light' ? '#6B7280' : '#9CA3AF',
    border: themeMode === 'light' ? '#E5E7EB' : '#374151',
    primary: '#f59b95',
    primaryDark: '#f7a8a3',
    error: '#EF4444',
    success: '#10B981',
    warning: '#F59E0B',
  };

  return {
    themeMode,
    toggleTheme,
    setThemeMode,
    currentTheme,
    colors,
    isDark: themeMode === 'dark',
  };
};
