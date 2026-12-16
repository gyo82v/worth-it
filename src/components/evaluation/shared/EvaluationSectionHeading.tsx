import type { ComponentProps, ReactNode } from "react";
import { View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";


interface EvaluationSectionHeadingProps {
    title: string;
    icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
    rightContent?: ReactNode;
}


export default function EvaluationSectionHeading({
    title,
    icon,
    rightContent,
}: EvaluationSectionHeadingProps) {

    const { theme } = useTheme();

    return (
        <View className="flex-row items-center gap-3">

            {/* SECTION ICON */}
            <View
                className="h-10 w-10 items-center justify-center rounded-xl"
                style={{
                    backgroundColor: theme.surfaceSecondary,
                }}
            >
                <MaterialCommunityIcons
                    name={icon}
                    size={21}
                    color={theme.foreground}
                />
            </View>

            {/* SECTION TITLE */}
            <AppText
                variant="h2"
                style={{ flex: 1 }}
            >
                {title}
            </AppText>

            {/* OPTIONAL RIGHT CONTENT */}
            {rightContent && (
                <View>
                    {rightContent}
                </View>
            )}

        </View>
    );
}