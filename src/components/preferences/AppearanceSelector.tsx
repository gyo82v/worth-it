
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import AppText from "@/components/ui/AppText";
import Card from "@/components/ui/Card";

import { usePreferences } from "@/providers/PreferencesContext";
import { useTheme } from "@/theme";

import type { ThemePreference } from "@/types/preferences";

const options: {
  value: ThemePreference;
  icon: "phone-portrait-outline" | "sunny-outline" | "moon-outline";
}[] = [
  { value: "system", icon: "phone-portrait-outline" },
  { value: "light", icon: "sunny-outline" },
  { value: "dark", icon: "moon-outline" },
];

export default function AppearanceSelector() {
  const { t } = useTranslation("common");

  const { preferences, updatePreferences } = usePreferences();
  const { theme } = useTheme();

  async function handleSelect(value: ThemePreference) {
    if (value === preferences.theme) return;

    try {
      await updatePreferences({ theme: value });
    } catch (error) {
      console.error("Failed to update theme:", error);
    }
  }

  return (
    <View className="gap-3">
      <View className="gap-1">
        <AppText variant="h3">
          {t("preferences.appearance")}
        </AppText>

        <AppText variant="bodySmall" color="muted">
          {t("preferences.appearanceDescription")}
        </AppText>
      </View>

      <Card variant="outlined">
        <View className="flex-row gap-2">
          {options.map((option) => {
            const selected =
              preferences.theme === option.value;

            return (
              <Pressable
                key={option.value}
                className="flex-1 items-center justify-center rounded-xl border px-2 py-4 gap-2"
                style={{
                  backgroundColor: selected
                    ? theme.surfaceSecondary
                    : theme.surface,
                  borderColor: selected
                    ? theme.primary
                    : theme.border,
                }}
                accessibilityRole="radio"
                accessibilityLabel={t(
                  `preferences.${option.value}`
                )}
                accessibilityState={{ checked: selected }}
                onPress={() => {
                  void handleSelect(option.value);
                }}
              >
                <Ionicons
                  name={option.icon}
                  size={23}
                  color={selected ? theme.primary : theme.muted}
                />

                <AppText
                  variant="label"
                  color={
                    selected ? "primary" : "foregroundSecondary"
                  }
                  align="center"
                >
                  {t(`preferences.${option.value}`)}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </Card>
    </View>
  );
}
