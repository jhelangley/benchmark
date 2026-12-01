export const themes = {
  light: {
    background: "#ffffff",
    surface: "#d9d9d9",
    border: "#1a1a1a",
    text: "#111111",
    mutedText: "#555555",
    tint: "#0a7ea4",
    star: "#c99a00",
    pin: "#e53935",
  },
  dark: {
    background: "#151718",
    surface: "#2a2d30",
    border: "#8a8f94",
    text: "#ecedee",
    mutedText: "#9ba1a6",
    tint: "#ffffff",
    star: "#f5c518",
    pin: "#ff6b66",
  },
};

export type Theme = typeof themes.light;