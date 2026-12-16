import type { ComponentProps } from "react";
import { View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";


interface EvaluationSubsectionHeadingProps {
    title: string;
    icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
}


export default function EvaluationSubsectionHeading({
    title,
    icon,
}: EvaluationSubsectionHeadingProps) {

    const { theme } = useTheme();

    return (
        <View className="flex-row items-center gap-2">

            {/* SUBSECTION ICON */}
            <View
                className="h-8 w-8 items-center justify-center rounded-lg"
                style={{
                    backgroundColor: theme.surfaceSecondary,
                }}
            >
                <MaterialCommunityIcons
                    name={icon}
                    size={18}
                    color={theme.foregroundSecondary}
                />
            </View>

            {/* SUBSECTION TITLE */}
            <AppText
                variant="h3"
                style={{ flex: 1 }}
            >
                {title}
            </AppText>

        </View>
    );
}