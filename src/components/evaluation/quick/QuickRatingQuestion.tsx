import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";

import type {
    Rating,
    RatingAnswer,
} from "@/types/quickEvaluation";

interface QuickRatingQuestionProps {
    question: string;
    value: RatingAnswer | null;
    onChange: (value: RatingAnswer) => void;

    labels: Record<Rating, string>;

    allowNotApplicable?: boolean;
    notApplicableLabel?: string;

    error?: string;
}

const RATINGS: Rating[] = [1, 2, 3, 4, 5];

const NA_COLOR = "#D97706";
const NA_BACKGROUND = "rgba(217, 119, 6, 0.12)";

export default function QuickRatingQuestion({
    question,
    value,
    onChange,
    labels,
    allowNotApplicable = false,
    notApplicableLabel = "Not applicable",
    error,
}: QuickRatingQuestionProps) {

    const { theme } = useTheme();

    const selectedRating =
        typeof value === "number" ? value : null;

    const isNotApplicable = value === "notApplicable";

    return (
        <View className="gap-2">

            {/* QUESTION AND N/A */}

            <View className="flex-row items-center justify-between gap-3">

                <View className="flex-1">
                    <AppText variant="label">
                        {question}
                    </AppText>
                </View>

                {allowNotApplicable && (
                    <Pressable
                        onPress={() => onChange("notApplicable")}
                        accessibilityRole="radio"
                        accessibilityState={{
                            checked: isNotApplicable,
                        }}
                        accessibilityLabel={notApplicableLabel}
                        className="min-h-8 flex-row items-center justify-center gap-1 rounded-md border px-2"
                        style={{
                            borderColor: NA_COLOR,
                            backgroundColor: isNotApplicable
                                ? NA_BACKGROUND
                                : "transparent",
                        }}
                    >
                        <Ionicons
                            name={
                                isNotApplicable
                                    ? "checkmark-circle"
                                    : "remove-circle-outline"
                            }
                            size={16}
                            color={NA_COLOR}
                        />

                        <AppText
                            variant="caption"
                            style={{
                                color: NA_COLOR,
                                fontWeight: "600",
                            }}
                        >
                            N/A
                        </AppText>
                    </Pressable>
                )}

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
                        `${rating} out of 5. ${labels[rating]}`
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
                            filled && !isNotApplicable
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
                {labels[selectedRating]}
            </AppText>
        )}

        {isNotApplicable && (
            <AppText
                variant="caption"
                style={{
                    color: NA_COLOR,
                    textAlign: "right",
                }}
            >
                N/A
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