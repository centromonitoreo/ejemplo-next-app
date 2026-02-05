"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

type AppState = {
  theme: Theme;
  setTheme: (t: Theme) => void;

  region: string;
  setRegion: (r: string) => void;
};
const DEFAULT_APPSTATE: AppState ={
    theme:'light',
    setTheme: () => {},
    region:'',
    setRegion: () => {}
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [region, setRegion] = useState("CO");
  // conecta theme → CSS
  useEffect(() => {
    console.log(theme)
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        region,
        setRegion,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  try{

    if (!ctx) {
      throw new Error("useApp must be used inside AppProvider");
    }
  }catch{
    console.error('Ups.. no estas en el contexto')
    return DEFAULT_APPSTATE
  }
  return ctx;
}
