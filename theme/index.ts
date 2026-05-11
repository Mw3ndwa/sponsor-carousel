import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  globalCss: {
    body: {
      bg: "#fffcf1",
    },
  },
  theme: {
    tokens: {
      colors: {
        brand: {
          bg: { value: "#fffcf1" },
        },
        primary: {
          DEFAULT: { value: "#359AD8" },
          100: { value: "#D6F7FD" },
          200: { value: "#AFECFB" },
          300: { value: "#85D6F3" },
          400: { value: "#64BDE7" },
          500: { value: "#359AD8" },
          600: { value: "#2678B9" },
          700: { value: "#1A5A9B" },
          800: { value: "#10407D" },
          900: { value: "#0A2D67" },
        },
        secondary: {
          DEFAULT: { value: "#FFA912" },
          100: { value: "#FFF4CF" },
          200: { value: "#FFE7A0" },
          300: { value: "#FFD570" },
          400: { value: "#FFC54D" },
          500: { value: "#FFA912" },
          600: { value: "#DB880D" },
          700: { value: "#B76B09" },
          800: { value: "#935005" },
          900: { value: "#7A3D03" },
        },
      },
    },
    semanticTokens: {
      colors: {
        primary: {
          solid: { value: "{colors.primary.500}" },
          contrast: { value: "{colors.primary.100}" },
          fg: { value: "{colors.primary.700}" },
          muted: { value: "{colors.primary.100}" },
          subtle: { value: "{colors.primary.200}" },
          emphasized: { value: "{colors.primary.300}" },
          focusRing: { value: "{colors.primary.500}" },
        },
        secondary: {
          solid: { value: "{colors.secondary.500}" },
          contrast: { value: "{colors.secondary.100}" },
          fg: { value: "{colors.secondary.700}" },
          muted: { value: "{colors.secondary.100}" },
          subtle: { value: "{colors.secondary.200}" },
          emphasized: { value: "{colors.secondary.300}" },
          focusRing: { value: "{colors.secondary.500}" },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
