import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Theme } from '@/constants/theme';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'nightmare';

interface BestScores {
  easy: string | null;
  medium: string | null;
  hard: string | null;
  nightmare: string | null;
  easy_rift: string | null;
  medium_rift: string | null;
  hard_rift: string | null;
  nightmare_rift: string | null;
}

interface SettingsContextType {
  difficulty: Difficulty;
  theme: Theme;
  soundEnabled: boolean;
  bestScores: BestScores;
  riftEnabled: boolean;
  setDifficulty: (d: Difficulty) => void;
  setTheme: (t: Theme) => void;
  toggleSound: () => void;
  toggleRift: () => void;
  updateBestScore: (difficulty: Difficulty, time: string, milliseconds: number, isRift?: boolean) => void;
}

const defaultBestScores: BestScores = {
  easy: null,
  medium: null,
  hard: null,
  nightmare: null,
  easy_rift: null,
  medium_rift: null,
  hard_rift: null,
  nightmare_rift: null,
};

const SettingsContext = createContext<SettingsContextType | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [difficulty, setDifficultyState] = useState<Difficulty>('easy');
  const [theme, setThemeState] = useState<Theme>('dark');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [riftEnabled, setRiftEnabled] = useState(false);
  const [bestScores, setBestScores] = useState<BestScores>(defaultBestScores);

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem('settings');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.difficulty) setDifficultyState(parsed.difficulty);
          if (parsed.theme) setThemeState(parsed.theme);
          if (parsed.soundEnabled !== undefined) setSoundEnabled(parsed.soundEnabled);
          if (parsed.bestScores) setBestScores(parsed.bestScores);
          if (parsed.riftEnabled !== undefined) setRiftEnabled(parsed.riftEnabled);
        }
      } catch (e) {
        console.log('Failed to load settings:', e);
      }
    };
    load();
  }, []);

  const save = useCallback(async (data: object) => {
    try {
      await AsyncStorage.setItem('settings', JSON.stringify(data));
    } catch (e) {
      console.log('Failed to save settings:', e);
    }
  }, []);

  const setDifficulty = useCallback((d: Difficulty) => {
    setDifficultyState(d);
    save({ difficulty: d, theme, soundEnabled, bestScores, riftEnabled });
  }, [theme, soundEnabled, bestScores, riftEnabled, save]);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    save({ difficulty, theme: t, soundEnabled, bestScores, riftEnabled });
  }, [difficulty, soundEnabled, bestScores, riftEnabled, save]);

  const toggleSound = useCallback(() => {
    setSoundEnabled(prev => {
      const next = !prev;
      save({ difficulty, theme, soundEnabled: next, bestScores, riftEnabled });
      return next;
    });
  }, [difficulty, theme, bestScores, riftEnabled, save]);

  const toggleRift = useCallback(() => {
    setRiftEnabled(prev => {
      const next = !prev;
      save({ difficulty, theme, soundEnabled, bestScores, riftEnabled: next });
      return next;
    });
  }, [difficulty, theme, soundEnabled, bestScores, riftEnabled, save]);

  const updateBestScore = useCallback((
    diff: Difficulty,
    time: string,
    milliseconds: number,
    isRift: boolean = false,
  ): void => {
    const key = isRift ? `${diff}_rift` : diff;
    setBestScores(prev => {
      const current = prev[key as keyof BestScores];
      const currentMs = current
        ? parseInt(current.split(':')[0]) * 60000 +
          parseFloat(current.split(':')[1]) * 1000
        : Infinity;

      if (milliseconds < currentMs) {
        const next = { ...prev, [key]: time };
        save({ difficulty, theme, soundEnabled, bestScores: next, riftEnabled });
        return next;
      }
      return prev;
    });
  }, [difficulty, theme, soundEnabled, riftEnabled, save]);

  return (
    <SettingsContext.Provider value={{
      difficulty,
      theme,
      soundEnabled,
      bestScores,
      riftEnabled,
      setDifficulty,
      setTheme,
      toggleSound,
      toggleRift,
      updateBestScore,
    }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
}