
import { View } from "react-native";
import { Stack } from "expo-router";
import { useTranslation } from "react-i18next";

import AppScreen from "@/components/ui/AppScreen";

import AppearanceSelector from "@/components/preferences/AppearanceSelector";
import LanguageSelector from "@/components/preferences/LanguageSelector";

export default function PreferencesScreen() {
  const { t } = useTranslation("common");

  return (
    <>
      <Stack.Screen
        options={{
          title: t("preferences.title"),
        }}
      />

      <AppScreen scrollable>
        <View className="gap-6 py-6">
          <AppearanceSelector />
          <LanguageSelector />
        </View>
      </AppScreen>
    </>
  );
}
