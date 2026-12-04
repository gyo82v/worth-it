import { createContext } from "react";

import type { ThemeMode } from "@/types/theme";
import type { ThemePreference } from "@/types/preferences";
import type { AppTheme } from "./theme";

export interface ThemeContextValue {
  theme: AppTheme;
  mode: ThemeMode;
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => Promise<void>;
  setMode: (mode: ThemeMode) => void;
}

export const ThemeContext =
  createContext<ThemeContextValue | null>(null);
