
import { createContext, useContext } from "react";

import type { AppPreferences } from "@/types/preferences";

export interface PreferencesContextValue {
  preferences: AppPreferences;
  isLoaded: boolean;
  updatePreferences: (
    updates: Partial<AppPreferences>
  ) => Promise<void>;
}

export const PreferencesContext =
  createContext<PreferencesContextValue | null>(null);

export function usePreferences() {
  const context = useContext(PreferencesContext);

  if (!context) {
    throw new Error(
      "usePreferences must be used within a PreferencesProvider"
    );
  }

  return context;
}
