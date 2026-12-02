import { View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import {
    AppText,
    Card,
} from "@/components/ui";

export type AreaStatusTone =
    | "positive"
    | "warning"
    | "negative"
    | "neutral";

export interface AreaStatusItem {
    area: "financial" | "learning" | "satisfaction";
    title: string;
    label: string;
    tone: AreaStatusTone;
    value?: string | null;
    valueCaption?: string;
}

interface AreaStatusListProps {
    areas: AreaStatusItem[];
}

const AREA_ICONS = {
    financial: "wallet-outline",
    learning: "school-outline",
    satisfaction: "heart-outline",
} as const;

const STATUS_COLORS: Record<
    AreaStatusTone,
    { icon: string; background: string }
> = {
    positive: {
        icon: "#16A34A",
        background: "rgba(22, 163, 74, 0.12)",
    },
    warning: {
        icon: "#D97706",
        background: "rgba(217, 119, 6, 0.12)",
    },
    negative: {
        icon: "#DC2626",
        background: "rgba(220, 38, 38, 0.12)",
    },
    neutral: {
        icon: "#64748B",
        background: "rgba(100, 116, 139, 0.12)",
    },
};

export function AreaStatusList({ areas }: AreaStatusListProps) {

    return (
        <Card variant="outlined">

            <View className="gap-3">

                {areas.map((item) => {
                    const colors = STATUS_COLORS[item.tone];

                    return (
                        <View
                            key={item.area}
                            className="flex-row items-center gap-3"
                        >
                            {/* ICON */}
                            <View
                                className="h-10 w-10 items-center justify-center rounded-xl"
                                style={{
                                    backgroundColor: colors.background,
                                }}
                            >
                                <MaterialCommunityIcons
                                    name={AREA_ICONS[item.area]}
                                    size={22}
                                    color={colors.icon}
                                />
                            </View>

                            {/* AREA NAME AND STATUS */}
                            <View className="flex-1 gap-0.5">
                                <AppText variant="label">
                                    {item.title}
                                </AppText>

                                <AppText
                                    variant="caption"
                                    color="muted"
                                >
                                    {item.label}
                                </AppText>
                            </View>

                            {/* RESULT VALUE */}
                            <View className="items-end gap-0">
                                <AppText variant="title">
                                    {item.value ?? "—"}
                                </AppText>

                                {item.valueCaption && (
                                    <AppText
                                        variant="caption"
                                        color="muted"
                                    >
                                        {item.valueCaption}
                                    </AppText>
                                )}
                            </View>

                        </View>
                    );
                })}

            </View>

        </Card>
    );
}