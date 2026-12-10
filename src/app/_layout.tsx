import { Stack } from "expo-router";
import {useEffect} from "react";
import { ActivityIndicator, Platform, View } from "react-native";
import "../global.css";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import AppProvider from "@/providers/AppProvider";
import { QuickEvaluationFlowProvider} from "@/providers/QuickEvaluationFlowProvider";
import { AdvancedEvaluationFlowProvider } from "@/providers/AdvancedEvaluationFlowProvider";
import { usePreferences } from "@/providers/PreferencesContext";
import { useTheme } from "@/theme";

// Keep the native splash screen visible until preferences are loaded.
if (Platform.OS !== "web") {
  SplashScreen.preventAutoHideAsync().catch((error: unknown) => {
    console.warn("Failed to prevent splash screen from hiding:", error);
  });
}


function RootLayoutContent() {
  const { isLoaded } = usePreferences();
  const { mode } = useTheme();

  // Hide the native splash screen after initialization.
  useEffect(() => {
    if (isLoaded && Platform.OS !== "web") {
      SplashScreen.hide();
    }
  }, [isLoaded]);

  // Wait until preferences have been restored.
  if (!isLoaded) {
    // The browser does not have a native splash screen.
    if (Platform.OS === "web") {
      return (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActivityIndicator />
        </View>
      );
    }

    return null;
  }

  return (
    <QuickEvaluationFlowProvider>
        <AdvancedEvaluationFlowProvider>
            <Stack>
                <Stack.Screen
                    name="(tabs)"
                    options={{ headerShown: false }}
                />

                <Stack.Screen name="evaluation/quick" />
                <Stack.Screen name="evaluation/quick-results" />

                <Stack.Screen name="evaluation/advanced" />

                <Stack.Screen name="preferences" />
            </Stack>

            <StatusBar style={mode === "dark" ? "light" : "dark"} />
        </AdvancedEvaluationFlowProvider>
    </QuickEvaluationFlowProvider>
  )
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootLayoutContent />
    </AppProvider>
  );
}


