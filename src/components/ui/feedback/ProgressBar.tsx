import { View } from "react-native";

import AppText from "@/components/ui/AppText";
import { useTheme } from "@/theme";


export type ProgressBarVariant =
    | "primary"
    | "success"
    | "warning"
    | "error"
    | "muted";


interface ProgressBarProps {
    label?: string;
    variant?: ProgressBarVariant;
    progress: number;
}


export default function ProgressBar({
    label,
    variant = "primary",
    progress,
}: ProgressBarProps) {

    const { theme } = useTheme();

    // Keep progress between 0 and 1.
    const normalizedProgress = Number.isFinite(progress)
        ? Math.min(1, Math.max(0, progress))
        : 0;

    // Select the progress colour from the theme.
    const progressColors = {
        primary: theme.primary,
        success: theme.success,
        warning: theme.warning,
        error: theme.error,
        muted: theme.muted,
    };

    return (
        <View className="flex-row items-center gap-3">

            {/* PROGRESS TRACK */}

            <View
                className="h-1.5 flex-1 overflow-hidden rounded-full"
                style={{
                    backgroundColor: theme.divider,
                }}
            >
                <View
                    className="h-full rounded-full"
                    style={{
                        width: `${normalizedProgress * 100}%`,
                        backgroundColor: progressColors[variant],
                    }}
                />
            </View>

            {/* OPTIONAL LABEL */}

            {label && (
                <AppText variant="caption" color="muted">
                    {label}
                </AppText>
            )}

        </View>
    );
}