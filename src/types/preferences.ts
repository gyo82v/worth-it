import type { LanguageCode } from "@/i18n/languages";

export type ThemePreference = "system" | "light" | "dark";

export interface AppPreferences {
  theme: ThemePreference;
  language: LanguageCode;
}

export const DEFAULT_PREFERENCES: AppPreferences = {
  theme: "system",
  language: "en",
};
