import { View } from "react-native";

import { useTheme } from "@/theme";

interface ScoreBarProps {
    score: number | null;
}

export function ScoreBar({ score }: ScoreBarProps) {

    const { theme } = useTheme();

    return (
        <View
            className="h-2 w-full overflow-hidden rounded-full"
            style={{
                backgroundColor: theme.surfaceSecondary,
            }}
        >
            <View
                className="h-full rounded-full"
                style={{
                    width: `${score === null ? 0 : Math.min(100, Math.max(0, score))}%`,
                    backgroundColor: theme.primary,
                }}
            />
        </View>
    );
}