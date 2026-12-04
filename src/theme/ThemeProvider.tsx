
import { ReactNode, useCallback, useEffect, useState } from "react";
import { Appearance } from "react-native";

import { usePreferences } from "@/providers/PreferencesContext";

import { lightTheme, darkTheme } from "./theme";
import { ThemeContext } from "./ThemeContext";

import type { ThemeMode } from "@/types/theme";
import type { ThemePreference } from "@/types/preferences";

interface Props {
  children: ReactNode;
}

function getSystemMode(): ThemeMode {
  return Appearance.getColorScheme() === "dark"
    ? "dark"
    : "light";
}

export default function ThemeProvider({ children }: Props) {
  const { preferences, updatePreferences } = usePreferences();

  const preference = preferences.theme;

  const [systemMode, setSystemMode] = useState<ThemeMode>(getSystemMode);

  // Listen for changes to the device's appearance.
  useEffect(() => {
    const subscription = Appearance.addChangeListener(
      ({ colorScheme }) => {
        setSystemMode(
          colorScheme === "dark"
            ? "dark"
            : "light"
        );
      }
    );

    return () => subscription.remove();
  }, []);

  // Update the user's selected preference.
  const setPreference = useCallback(
    (nextPreference: ThemePreference) => {
      return updatePreferences({ theme: nextPreference });
    },
    [updatePreferences]
  );

  // Keep the previous setMode API for compatibility.
  const setMode = useCallback(
    (nextMode: ThemeMode) => {
      void setPreference(nextMode).catch((error: unknown) => {
        console.error("Failed to update theme preference:", error);
      });
    },
    [setPreference]
  );

  // Calculate the effective theme.
  const mode: ThemeMode =
    preference === "system"
      ? systemMode
      : preference;

  const theme =
    mode === "dark"
      ? darkTheme
      : lightTheme;

  return (
    <ThemeContext.Provider
      value={{
        theme,
        mode,
        preference,
        setPreference,
        setMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
