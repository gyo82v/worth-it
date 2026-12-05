
import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import AppText from "@/components/ui/AppText";
import Card from "@/components/ui/Card";

import { usePreferences } from "@/providers/PreferencesContext";
import { useTheme } from "@/theme";

import { SUPPORTED_LANGUAGES } from "@/i18n/languages";
import type { LanguageCode } from "@/i18n/languages";

export default function LanguageSelector() {
  const { t } = useTranslation("common");

  const { preferences, updatePreferences } = usePreferences();
  const { theme } = useTheme();

  async function handleSelect(language: LanguageCode) {
    if (language === preferences.language) return;

    try {
      await updatePreferences({ language });
    } catch (error) {
      console.error("Failed to update language:", error);
    }
  }

  return (
    <View className="gap-3">
      <View className="gap-1">
        <AppText variant="h3">
          {t("preferences.language")}
        </AppText>

        <AppText variant="bodySmall" color="muted">
          {t("preferences.languageDescription")}
        </AppText>
      </View>

      <Card variant="outlined">
        <View>
          {SUPPORTED_LANGUAGES.map((language, index) => {
            const selected =
              preferences.language === language.code;

            return (
              <View key={language.code}>
                {index > 0 && (
                  <View
                    style={{
                      height: StyleSheet.hairlineWidth,
                      backgroundColor: theme.divider,
                    }}
                  />
                )}

                <Pressable
                  className="flex-row items-center justify-between py-3"
                  accessibilityRole="radio"
                  accessibilityLabel={language.label}
                  accessibilityState={{ checked: selected }}
                  onPress={() => {
                    void handleSelect(language.code);
                  }}
                >
                  <AppText
                    variant="body"
                    color={
                      selected ? "primary" : "foreground"
                    }
                    style={{
                      fontWeight: selected ? "600" : "400",
                    }}
                  >
                    {language.label}
                  </AppText>

                  {selected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={21}
                      color={theme.primary}
                    />
                  )}
                </Pressable>
              </View>
            );
          })}
        </View>
      </Card>
    </View>
  );
}
