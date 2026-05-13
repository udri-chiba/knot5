import React, { createContext, useContext, useState } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  colors: typeof darkColors;
}

const darkColors = {
  bg: "#0D0D0D",
  card: "#1A1A1A",
  accent: "#1d66ec",
  accentGlow: "rgba(226, 37, 37, 0.25)",
  accentRing: "#1f1f58",
  text: "#FFFFFF",
  subtext: "#888888",
  tagline: "#4ADE80",
  inputBg: "#1F1F1F",
  inputBorder: "#788af1",
  chipBg: "#1F1F1F",
  chipBorder: "#788af1",
  deleteBg: "#2A1A1A",
};

const lightColors = {
  bg: "#f8dcec",
  card: "#FFFFFF",
  accent: "#fa80c7",
  accentGlow: "rgba(34,197,94,0.2)",
  accentRing: "#22d1dd",
  text: "#1A1A1A",
  subtext: "#555555",
  tagline: "#16A34A",
  inputBg: "#FFFFFF",
  inputBorder: "#ec69f1",
  chipBg: "#F0FDF4",
  chipBorder: "#ec69f1",
  deleteBg: "#FEF2F2",
};

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
  colors: darkColors,
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("dark");
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const colors = theme === "dark" ? darkColors : lightColors;
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);