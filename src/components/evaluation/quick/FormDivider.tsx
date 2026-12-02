import { View } from "react-native";

import { useTheme } from "@/theme";

interface FormDividerProps {
    variant?: "question" | "section";
}

export default function FormDivider({
    variant = "question",
}: FormDividerProps) {

    const { theme } = useTheme();

    const isSection = variant === "section";

    return (
        <View
            style={{
                height: isSection ? 2 : 1,
                backgroundColor: theme.border,
                opacity: isSection ? 0.9 : 0.55,
            }}
        />
    );
}