// theme_cambodian.js - Apsara Flavors Color Palette

export const colors = {
  // Primary Gold Colors (Cambodian Royal Gold)
  primary: "#D4AF37", // Royal Gold
  primaryDark: "#8B6914", // Dark Gold/Bronze
  primaryLight: "#F4E4C1", // Light Gold/Cream

  // Warm Beige/Natural Tones
  warmBeige: "#E8D5A8",
  cream: "#FFF8E7",
  sand: "#F5E6D3",

  // Accent Colors
  terracotta: "#C75B39", // For spicy/hot items
  greenHerb: "#7C9D6E", // For fresh herbs
  brownEarth: "#6B5416", // For traditional elements

  // Background Colors
  white: "#FFFFFF",
  background: "#FFFEF9", // Warm white
  cardBg: "#FFFFFF",
  inputBg: "#FFF8F0",

  // Text Colors
  textPrimary: "#3D2F1F", // Dark brown
  textSecondary: "#6B5416",
  textTertiary: "#8B7355",
  textLight: "#B5A189",

  // Functional Colors
  success: "#7C9D6E",
  warning: "#D4AF37",
  error: "#C75B39",
  info: "#8B6914",

  // Rating
  star: "#D4AF37",

  // Shadows
  shadowColor: "#3D2F1F",
};

export const gradients = {
  primary: ["#D4AF37", "#F4E4C1", "#E8D5A8"],
  warm: ["#F4E4C1", "#FFF8E7", "#FFFFFF"],
  dark: ["#8B6914", "#6B5416", "#3D2F1F"],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  round: 999,
};

export const typography = {
  // Font Sizes
  xs: 11,
  sm: 13,
  base: 15,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,

  // Font Weights
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
};

export const shadows = {
  small: {
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  gold: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
};

export default {
  colors,
  gradients,
  spacing,
  borderRadius,
  typography,
  shadows,
};
