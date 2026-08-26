// Centralized theme tokens.
// These are mirrored as CSS variables in src/index.css (:root and html.light).
// Change the values THERE to actually re-theme the site — this file exists so
// components/JS logic can read the same source of truth (e.g. for canvas/SVG
// drawing that can't use CSS variables directly).

export const theme = {
  dark: {
    background: "#050505",
    surface: "#0D0D0D",
    surfaceAlt: "#131316",
    primaryColor: "#3B82F6", // electric blue
    secondaryColor: "#2563EB",
    accentColor: "#8B5CF6", // violet
    textColor: "#F5F5F7",
    mutedColor: "#94989A",
  },
  light: {
    background: "#FAFAFA",
    surface: "#FFFFFF",
    surfaceAlt: "#F2F2F5",
    primaryColor: "#2563EB",
    secondaryColor: "#1D4ED8",
    accentColor: "#7C3AED",
    textColor: "#0A0A0C",
    mutedColor: "#5B5F66",
  },
  fonts: {
    display: "'Space Grotesk', sans-serif",
    body: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
};

export default theme;
