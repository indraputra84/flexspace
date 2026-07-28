/**
 * FlexSpace Theme Constants
 *
 * Centralized theme configuration for the app.
 * Colors here are kept in sync with global.css for non-Tailwind usage
 * (e.g., navigation theme, status bar, etc.)
 */

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#ffffff',
    tint: '#6366f1',
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: '#6366f1',
    card: '#f8f8fc',
    border: '#e5e7eb',
  },
  dark: {
    text: '#ECEDEE',
    background: '#0f0f14',
    tint: '#818cf8',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#818cf8',
    card: '#1e1e28',
    border: '#2a2a38',
  },
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
})!;

export type ColorScheme = keyof typeof Colors;
