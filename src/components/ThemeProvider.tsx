'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type ThemeMode = 'dark' | 'light';

type ThemeContextValue = {
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>('dark');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = (typeof window !== 'undefined' && localStorage.getItem('theme-mode')) as ThemeMode | null;
    const initial: ThemeMode = stored ?? 'dark';
    setModeState(initial);
    applyMode(initial);
    setHydrated(true);
  }, []);

  function applyMode(m: ThemeMode) {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (m === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }

  function setMode(m: ThemeMode) {
    setModeState(m);
    applyMode(m);
    if (typeof window !== 'undefined') localStorage.setItem('theme-mode', m);
  }

  return (
    <ThemeContext.Provider value={{ mode, setMode, toggle: () => setMode(mode === 'dark' ? 'light' : 'dark') }}>
      <div style={{ visibility: hydrated ? 'visible' : 'visible' }}>{children}</div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
