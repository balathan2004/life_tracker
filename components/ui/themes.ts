import { MD3DarkTheme } from "react-native-paper";

const fontConfig = {
  default: {
    fontFamily: "Poppins-Regular",
    fontWeight: "400",
    letterSpacing: 0,
  },
  displayLarge: {
    fontFamily: "Poppins-SemiBold",
    fontWeight: "400",
    fontSize: 32,
    lineHeight: 64,
    letterSpacing: 0,
  },
  displayMedium: {
    fontFamily: "Poppins-SemiBold",
    fontWeight: "400",
    fontSize: 28,
    lineHeight: 52,
    letterSpacing: 0,
  },
  displaySmall: {
    fontFamily: "Poppins-SemiBold",
    fontWeight: "400",
    fontSize: 24,
    lineHeight: 44,
    letterSpacing: 0,
  },

  bodyLarge: {
    fontFamily: "Poppins-Medium",
    fontWeight: "400",
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0.5,
  },
  bodyMedium: {
    fontFamily: "Poppins-Medium",
    fontWeight: "400",
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0.25,
  },
  bodySmall: {
    fontFamily: "Poppins-Medium",
    fontWeight: "400",
    fontSize: 16,
    lineHeight: 1.5 * 16,
    letterSpacing: 0.4,
  },
  labelLarge: {
    fontFamily: "Poppins-Regular",
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  labelMedium: {
    fontFamily: "Poppins-Regular",
    fontWeight: "300",
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.5,
  },
  labelSmall: {
    fontFamily: "Poppins-Regular",
    fontWeight: "400",
    fontSize: 10,
    lineHeight: 16,
    letterSpacing: 0.5,
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,


    // Primary
    primary: "#0A84FF",
    onPrimary: "#FFFFFF",
    primaryContainer: "#141C2F",
    onPrimaryContainer: "#D6E8FF",

    // Background & surfaces
    background: "#222531",
    onBackground: "#FFFFFF",
    surface: "#1C1C1E",
    onSurface: "#FFFFFF",
    surfaceVariant: "#2B3040",
    onSurfaceVariant: "#A5ADBD",

    // Borders & dividers
    outline: "#454B5A",
    outlineVariant: "#353B49",

    // Secondary
    secondary: "#A5B4CC",
    onSecondary: "#172033",
    secondaryContainer: "#303B50",
    onSecondaryContainer: "#DCE6F5",

    // Status
    error: "#FF453A",
    onError: "#FFFFFF",
    errorContainer: "#4A2024",
    onErrorContainer: "#FFDAD6",

    // Additional status colours
    success: "#30D158",
    warning: "#FFD60A",
    info: "#64D2FF",

    // Text
    text: "#FFFFFF",
    disabled: "#737987",
    placeholder: "#8B93A3",

  },
  fonts: fontConfig,
};
