
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  DEFAULT_PREFERENCES,
  type AppPreferences,
  type ThemePreference,
} from "@/types/preferences";

import {
  SUPPORTED_LANGUAGES,
  type LanguageCode,
} from "@/i18n/languages";

const STORAGE_KEY = "worth-it.preferences";

// Validate theme values retrieved from storage.
function isThemePreference(value: unknown): value is ThemePreference {
  return (
    value === "system" ||
    value === "light" ||
    value === "dark"
  );
}

// Validate language values against supported languages.
function isLanguageCode(value: unknown): value is LanguageCode {
  return SUPPORTED_LANGUAGES.some(
    (language) => language.code === value
  );
}

// Check that the stored value is a valid object.
function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

// Read preferences from local storage.
export async function loadPreferences(): Promise<AppPreferences> {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return { ...DEFAULT_PREFERENCES };
    }

    const parsed: unknown = JSON.parse(stored);

    if (!isRecord(parsed)) {
      return { ...DEFAULT_PREFERENCES };
    }

    return {
      theme: isThemePreference(parsed.theme)
        ? parsed.theme
        : DEFAULT_PREFERENCES.theme,

      language: isLanguageCode(parsed.language)
        ? parsed.language
        : DEFAULT_PREFERENCES.language,
    };

  } catch (error) {
    console.error("Failed to load preferences:", error);
    return { ...DEFAULT_PREFERENCES };
  }
}

// Save preferences to local storage.
export async function savePreferences(
  preferences: AppPreferences
): Promise<void> {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(preferences)
  );
}
