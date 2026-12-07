//import { Platform } from 'react-native';
export const themes = {
  light: {
    background: "#ffffff",
    surface: "#d9d9d9",
    border: "#1a1a1a",
    text: "#111111",
    mutedText: "#555555",
    tint: "#D6EEDC",
    star: "#c99a00",
    pin: "#e53935",
    fill: "#D6EEDC",
    navTint: "#8CC79F", 
    error: "#b00020",
    button: "#2F7D4F",
    buttonText: "#FFFFFF",
  },
  dark: {
    background: "#151718",
    surface: "#2a2d30",
    border: "#8a8f94",
    text: "#ecedee",
    mutedText: "#9ba1a6",
    tint: "#2B4A38",
    star: "#f5c518",
    pin: "#ff6b66",
    fill: "#1F3A2B",
    navTint: "#8CC79F",
    error: "#ff6b66",
    button: "#3F9D68",
    buttonText: "#FFFFFF",
  },
};

export type Theme = typeof themes.light;