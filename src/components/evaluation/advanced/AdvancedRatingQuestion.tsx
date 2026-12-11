
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";

import type {
    AdvancedRating,
    AdvancedRatingFormAnswer,
} from "@/types/advancedEvaluation";


export type AdvancedRatingScale = Record<AdvancedRating, string>;


interface AdvancedRatingQuestionProps {
    question: string;

    value: AdvancedRatingFormAnswer;
    onChange: (value: AdvancedRatingFormAnswer) => void;

    scale: AdvancedRatingScale;

    notRelevantLabel: string;

    error?: string;
}


const RATINGS: AdvancedRating[] = [1, 2, 3, 4, 5];

const NOT_RELEVANT_COLOR = "#D97706";
const NOT_RELEVANT_BACKGROUND = "rgba(217, 119, 6, 0.12)";


export default function AdvancedRatingQuestion({
    question,
    value,
    onChange,
    scale,
    notRelevantLabel,
    error,
}: AdvancedRatingQuestionProps) {

    const { theme } = useTheme();

    const selectedRating =
        typeof value === "number" ? value : null;

    const isExcluded = value === "excluded";


    return (
        <View className="gap-2">

            {/* QUESTION AND EXCLUSION */}

            <View className="flex-row items-center justify-between gap-3">

                <View className="flex-1">
                    <AppText variant="label">
                        {question}
                    </AppText>
                </View>

                <Pressable
                    onPress={() =>
                        onChange(isExcluded ? null : "excluded")
                    }
                    accessibilityRole="radio"
                    accessibilityState={{
                        checked: isExcluded,
                    }}
                    accessibilityLabel={notRelevantLabel}
                    className="min-h-8 flex-row items-center justify-center gap-1 rounded-md border px-2"
                    style={{
                        borderColor: NOT_RELEVANT_COLOR,
                        backgroundColor: isExcluded
                            ? NOT_RELEVANT_BACKGROUND
                            : "transparent",
                    }}
                >
                    <Ionicons
                        name={
                            isExcluded
                                ? "checkmark-circle"
                                : "remove-circle-outline"
                        }
                        size={16}
                        color={NOT_RELEVANT_COLOR}
                    />

                    <AppText
                        variant="caption"
                        style={{
                            color: NOT_RELEVANT_COLOR,
                            fontWeight: "600",
                        }}
                    >
                        {notRelevantLabel}
                    </AppText>
                </Pressable>

            </View>


            {/* STARS AND SELECTED LABEL */}

            <View className="flex-row items-center gap-2">

                {/* STAR ROW */}

                <View className="flex-1 flex-row gap-1">

                    {RATINGS.map((rating) => {

                        const selected = selectedRating === rating;

                        const filled =
                            selectedRating !== null &&
                            rating <= selectedRating;

                        return (
                            <Pressable
                                key={rating}
                                onPress={() => onChange(rating)}
                                accessibilityRole="radio"
                                accessibilityState={{
                                    checked: selected,
                                }}
                                accessibilityLabel={
                                    `${rating} out of 5. ${scale[rating]}`
                                }
                                className="flex-1 min-w-0 min-h-11 items-center justify-center rounded-lg"
                                style={{
                                    backgroundColor: selected
                                        ? theme.surfaceSecondary
                                        : "transparent",
                                }}
                            >
                                <Ionicons
                                    name={filled ? "star" : "star-outline"}
                                    size={25}
                                    color={
                                        filled && !isExcluded
                                            ? theme.primary
                                            : theme.muted
                                    }
                                />
                            </Pressable>
                        );
                    })}

                </View>


                {/* FIXED-WIDTH FEEDBACK */}

                <View
                    className="items-end justify-center"
                    style={{
                        width: 112,
                        flexShrink: 0,
                    }}
                >
                    {selectedRating !== null && (
                        <AppText
                            variant="caption"
                            color="primary"
                            style={{ textAlign: "right" }}
                        >
                            {scale[selectedRating]}
                        </AppText>
                    )}

                    {isExcluded && (
                        <AppText
                            variant="caption"
                            style={{
                                color: NOT_RELEVANT_COLOR,
                                textAlign: "right",
                            }}
                        >
                            {notRelevantLabel}
                        </AppText>
                    )}
                </View>

            </View>


            {/* VALIDATION ERROR */}

            {error && (
                <AppText
                    variant="caption"
                    color="error"
                >
                    {error}
                </AppText>
            )}

        </View>
    );
}

