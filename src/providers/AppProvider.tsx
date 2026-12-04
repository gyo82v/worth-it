import ThemeProvider  from "@/theme/ThemeProvider";
import { AuthProvider } from "@/providers/AuthProvider";
import { I18nextProvider } from "react-i18next";
import PreferencesProvider from "@/providers/PreferencesProvider";
import i18n from "@/i18n";

export default function AppProvider({children}: {children: React.ReactNode;}) {
  return (
    <I18nextProvider i18n={i18n}>
      <PreferencesProvider>
        <AuthProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </AuthProvider>
      </PreferencesProvider>
    </I18nextProvider>
  );
}

