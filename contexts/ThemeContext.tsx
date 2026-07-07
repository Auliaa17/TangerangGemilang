import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

export type ThemeColors = {
  purple: string;
  purpleLight: string;
  purpleDark: string;
  navy: string;
  navyLight: string;
  accent: string;
  accentLight: string;
  white: string;
  black: string;
  gray: string;
  grayLight: string;
  grayBorder: string;
  green: string;
  greenBg: string;
  orange: string;
  orangeBg: string;
  red: string;
  redBg: string;
  heroGradient: string;
  surface: string;
  surfaceBorder: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
};

export const darkColors: ThemeColors = {
  purple: '#5D4037',
  purpleLight: '#3E2723',
  purpleDark: '#2C1810',
  navy: '#4E342E',
  navyLight: '#3E2723',
  accent: '#E91E63',
  accentLight: '#F48FB1',
  white: '#FFF8E1',
  black: '#1A0E0A',
  gray: '#8D6E63',
  grayLight: '#FCE4EC',
  grayBorder: '#4E342E',
  green: '#10b981',
  greenBg: '#064e3b',
  orange: '#f59e0b',
  orangeBg: '#451a03',
  red: '#ef4444',
  redBg: '#450a0a',
  heroGradient: '#3E2723',
  surface: '#2C1810',
  surfaceBorder: '#4E342E',
  textPrimary: '#FFF8E1',
  textSecondary: '#D7CCC8',
  textMuted: '#A1887F',
};

export const lightColors: ThemeColors = {
  purple: '#6D4C41',
  purpleLight: '#FCE4EC',
  purpleDark: '#4E342E',
  navy: '#5D4037',
  navyLight: '#FCE4EC',
  accent: '#E91E63',
  accentLight: '#F48FB1',
  white: '#FFFFFF',
  black: '#FFF8E1',
  gray: '#8D6E63',
  grayLight: '#FCE4EC',
  grayBorder: '#D7CCC8',
  green: '#16a34a',
  greenBg: '#dcfce7',
  orange: '#d97706',
  orangeBg: '#fef3c7',
  red: '#dc2626',
  redBg: '#fee2e2',
  heroGradient: '#6D4C41',
  surface: '#FFFFFF',
  surfaceBorder: '#D7CCC8',
  textPrimary: '#3E2723',
  textSecondary: '#6D4C41',
  textMuted: '#A1887F',
};

type ThemeContextType = {
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  colors: darkColors,
  isDark: true,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemScheme !== 'light');

  useEffect(() => {
    setIsDark(systemScheme !== 'light');
  }, [systemScheme]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const value = useMemo(() => ({
    colors: isDark ? darkColors : lightColors,
    isDark,
    toggleTheme,
  }), [isDark, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useColors(): ThemeColors {
  return useContext(ThemeContext).colors;
}

export function useTheme() {
  return useContext(ThemeContext);
}
