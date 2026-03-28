export type Theme = 'dark' | 'neon' | 'blood';

export interface ThemeColors {
  background: string;
  wall: string;
  path: string;
  player: string;
  exit: string;
  text: string;
  textMuted: string;
  border: string;
  button: string;
}

export const themes: Record<Theme, ThemeColors> = {
  dark: {
    background: '#030712',
    wall: '#14532d',
    path: '#030712',
    player: '#4ade80',
    exit: '#fbbf24',
    text: '#4ade80',
    textMuted: '#166534',
    border: '#4ade80',
    button: '#14532d',
  },
  neon: {
    background: '#0a0a0a',
    wall: '#1e3a5f',
    path: '#0a0a0a',
    player: '#00d4ff',
    exit: '#ff00ff',
    text: '#00d4ff',
    textMuted: '#1e3a5f',
    border: '#00d4ff',
    button: '#1e3a5f',
  },
  blood: {
    background: '#0a0000',
    wall: '#7f1d1d',
    path: '#0a0000',
    player: '#ef4444',
    exit: '#fbbf24',
    text: '#ef4444',
    textMuted: '#7f1d1d',
    border: '#ef4444',
    button: '#7f1d1d',
  },
};