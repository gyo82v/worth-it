
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";

export default function AppHeader() {
  const router = useRouter();
  const { theme } = useTheme();
  const { t } = useTranslation("common");

  return (
    <View
      className="flex-row items-center justify-between px-4 py-3 border-b"
      style={{
        backgroundColor: theme.background,
        borderBottomColor: theme.divider,
      }}
    >
      <AppText variant="h2">
        Worth It
      </AppText>

      <Pressable
        className="h-11 w-11 items-center justify-center rounded-xl border"
        style={({ pressed }) => ({
          backgroundColor: theme.surface,
          borderColor: theme.border,
          opacity: pressed ? 0.6 : 1,
        })}
        onPress={() => router.push("/preferences")}
        accessibilityRole="button"
        accessibilityLabel={t("preferences.title")}
        hitSlop={6}
      >
        <Ionicons
          name="settings-outline"
          size={23}
          color={theme.foreground}
        />
      </Pressable>
    </View>
  );
}
