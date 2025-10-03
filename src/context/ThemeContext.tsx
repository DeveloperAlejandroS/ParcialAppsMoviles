import { DarkTheme, DefaultTheme, Theme } from "@react-navigation/native";
import React, { createContext, ReactNode, useContext, useState } from "react";

type ThemeContextType = {
  darkMode: boolean;
  toggleTheme: () => void;
  navigationTheme: Theme;
};

const ThemeContext = createContext<ThemeContextType>({
  darkMode: false,
  toggleTheme: () => {},
  navigationTheme: DefaultTheme,
});

export const useThemeContext = () => useContext(ThemeContext);

type Props = { children: ReactNode };

export const ThemeProvider = ({ children }: Props) => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleTheme,
        navigationTheme: darkMode ? DarkTheme : DefaultTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
