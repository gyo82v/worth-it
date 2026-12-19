import { View } from "react-native";

import { useTheme } from "@/theme";

export function SectionDivider({className}: {className?: string}) {
    const { theme } = useTheme();

    return (
        <View
            className={`h-px ${className || ""}`}
            style={{ backgroundColor: theme.border }}
        />
    );
}

export function FieldDivider({className}: {className?: string}) {
    const { theme } = useTheme();

    return (
        <View
            className={`h-px ${className || ""}`}
            style={{ backgroundColor: theme.divider }}
        />
    );
}
