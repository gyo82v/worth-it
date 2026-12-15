import {
    StyleProp,
    View,
    ViewStyle,
} from "react-native";

import { AppText } from "@/components/ui";

import { useTheme } from "@/theme";


export interface OverallResultCardProps {
    score: number | null;

    verdictLabel: string | null;

    priorityLabel: string;

    priorityValue: string;

    style?: StyleProp<ViewStyle>;
}


export default function OverallResultCard({
    score,
    verdictLabel,
    priorityLabel,
    priorityValue,
    style,
}: OverallResultCardProps) {

    const { theme } = useTheme();

    const hasScore = score !== null;


    return (
        <View
            className="items-center gap-5 rounded-2xl border px-6 py-7"
            style={[
                {
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                },
                style,
            ]}
        >

            {/* VERDICT */}

            {verdictLabel && (
                <AppText
                    variant="h2"
                    color="foreground"
                    align="center"
                >
                    {verdictLabel}
                </AppText>
            )}


            {/* OVERALL SCORE */}

            <View className="flex-row items-baseline justify-center">

                <AppText
                    variant="display"
                    color={hasScore ? "primary" : "muted"}
                    style={{
                        fontSize: 68,
                        lineHeight: 76,
                    }}
                >
                    {hasScore
                        ? Math.round(score)
                        : "—"}
                </AppText>

                <AppText
                    variant="title"
                    color="muted"
                >
                    {" "}/ 100
                </AppText>

            </View>


            {/* MAIN PRIORITY */}

            <View className="flex-row items-baseline justify-center gap-2">

                <AppText
                    variant="caption"
                    color="muted"
                >
                    {priorityLabel}
                </AppText>

                <AppText
                    variant="title"
                    color="foreground"
                >
                    {priorityValue}
                </AppText>

            </View>

        </View>
    );
}