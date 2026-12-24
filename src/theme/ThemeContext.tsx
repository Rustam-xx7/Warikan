import React, { createContext, useContext, useMemo, useState } from 'react';
import { darkColors, elevation, lightColors, ThemeColors, ThemeMode } from './tokens';

interface ThemeContextValue {
  mode: ThemeMode;
  colors: ThemeColors;
  shadows: ReturnType<typeof elevation>;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Default to the signature Stitch Obsidian & Electric Lime dark theme
  const [mode, setMode] = useState<ThemeMode>('dark');

  const value = useMemo<ThemeContextValue>(() => {
    const colors = mode === 'dark' ? darkColors : lightColors;
    return {
      mode,
      colors,
      shadows: elevation(mode),
      toggleTheme: () => setMode(prev => (prev === 'dark' ? 'light' : 'dark')),
      setThemeMode: next => setMode(next),
    };
  }, [mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
