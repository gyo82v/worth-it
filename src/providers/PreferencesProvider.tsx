
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

import {
  DEFAULT_PREFERENCES,
  type AppPreferences,
} from "@/types/preferences";

import {
  loadPreferences,
  savePreferences,
} from "@/services/preferencesStorage";

import { PreferencesContext } from "./PreferencesContext";
import i18n from "@/i18n";

interface Props {
  children: ReactNode;
}

export default function PreferencesProvider({ children }: Props) {
  const [preferences, setPreferences] = useState<AppPreferences>(
    DEFAULT_PREFERENCES
  );

  const [isLoaded, setIsLoaded] = useState(false);

  const preferencesRef = useRef<AppPreferences>(
    DEFAULT_PREFERENCES
  );

  const saveQueueRef = useRef<Promise<void>>(Promise.resolve());

  // Load saved preferences when the provider mounts.
  useEffect(() => {
    let isMounted = true;

    async function initialize() {
      const savedPreferences = await loadPreferences();

      try {
        await i18n.changeLanguage(savedPreferences.language);
      } catch (error) {
        console.error("Failed to initialize language:", error);
      }

      if (!isMounted) return;

      preferencesRef.current = savedPreferences;
      setPreferences(savedPreferences);
      setIsLoaded(true);
    }

    initialize();

    return () => {
      isMounted = false;
    };
  }, []);

  // Update preferences and persist them.
  
const updatePreferences = useCallback(
  async (updates: Partial<AppPreferences>) => {
    if (!isLoaded) {
      throw new Error("Preferences are not loaded yet.");
    }

    const nextPreferences = {
      ...preferencesRef.current,
      ...updates,
    };

    // Update the current value and React state.
    preferencesRef.current = nextPreferences;
    setPreferences(nextPreferences);

    // Save changes sequentially.
    const saveOperation = saveQueueRef.current
      .catch(() => undefined)
      .then(async () => {
        // Apply the selected language if necessary.
        if (i18n.language !== nextPreferences.language) {
          await i18n.changeLanguage(nextPreferences.language);
        }

        // Persist the updated preferences.
        await savePreferences(nextPreferences);
      });

    saveQueueRef.current = saveOperation;

    await saveOperation;
  },
  [isLoaded]
);

  const value = useMemo(
    () => ({
      preferences,
      isLoaded,
      updatePreferences,
    }),
    [preferences, isLoaded, updatePreferences]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}
