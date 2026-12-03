import { Switch, View } from "react-native";

import {
    AppText,
    Card,
} from "@/components/ui";

import { useTheme } from "@/theme";

interface EvaluationAreaToggleCardProps {
    title: string;
    description: string;
    value: boolean;
    onValueChange: (enabled: boolean) => void;

    disabled?: boolean;
    statusLabel?: string;
}

export default function EvaluationAreaToggleCard({
    title,
    description,
    value,
    onValueChange,
    disabled = false,
    statusLabel,
}: EvaluationAreaToggleCardProps) {

    const { theme } = useTheme();

    return (
        <Card variant="outlined">

            <View className="flex-row items-center gap-3">

                {/* AREA INFORMATION */}
                <View className="flex-1 gap-1">

                    <AppText variant="title">
                        {title}
                    </AppText>

                    <AppText
                        variant="bodySmall"
                        color="muted"
                    >
                        {description}
                    </AppText>

                    {statusLabel && (
                        <AppText
                            variant="caption"
                            color="primary"
                        >
                            {statusLabel}
                        </AppText>
                    )}

                </View>

                {/* TOGGLE */}
                <Switch
                    value={value}
                    onValueChange={onValueChange}
                    disabled={disabled}
                    trackColor={{
                        false: theme.border,
                        true: theme.primary,
                    }}
                    thumbColor={theme.surface}
                    accessibilityLabel={title}
                />

            </View>

        </Card>
    );
}