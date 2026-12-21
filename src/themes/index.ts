export const palettes = {
  light: {
    surface: "#FFFFFF",
    ink: "#18243A",
    soft: "#58677C",
    accent: "#11685E",
    onAccent: "#FFFFFF",
    weekend: "#AF304A",
    range: "#D9F3EC",
  },
  dark: {
    surface: "#14212F",
    ink: "#F5F9FF",
    soft: "#B2C1D6",
    accent: "#72E1C7",
    onAccent: "#102C26",
    weekend: "#FF96A7",
    range: "#254A4A",
  },
};

export type ThemeOptions = {
  theme?: "light" | "dark" | "system";
  colors?: Partial<typeof palettes.light>;
};
