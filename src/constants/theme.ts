/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    background: "#FFFDF7",
    backgroundSecondary: "#FEFCE8",
    backgroundMuted: "#FEF3C7",
    foreground: "#1C0A00",
    foregroundSecondary: "#44403C",
    foregroundMuted: "#78716C",
    card: "#FFFFFF",
    cardForeground: "#1C0A00",
    border: "#FDE68A",
    input: "#FEFCE8",
    ring: "#D97706",
    primary: "#D97706",
    primaryForeground: "#FFFFFF",
    secondary: "#FEF3C7",
    secondaryForeground: "#92400E",
    success: "#16A34A",
    warning: "#F59E0B",
    error: "#DC2626",
    info: "#2563EB",
  },

  dark: {
    background: "#1A0F00",
    backgroundSecondary: "#26190A",
    backgroundMuted: "#451A03",
    foreground: "#FEFCE8",
    foregroundSecondary: "#FDE68A",
    foregroundMuted: "#FCD34D",
    card: "#26190A",
    cardForeground: "#FEFCE8",
    border: "#78350F",
    input: "#451A03",
    ring: "#FBBF24",
    primary: "#FBBF24",
    primaryForeground: "#1A0F00",
    secondary: "#78350F",
    secondaryForeground: "#FDE68A",
    success: "#34D399",
    warning: "#FCD34D",
    error: "#F87171",
    info: "#60A5FA",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
