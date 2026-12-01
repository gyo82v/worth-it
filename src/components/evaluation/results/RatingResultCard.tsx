import { View } from "react-native";

import {
    AppText,
    Card,
} from "@/components/ui";

import type { RatingAreaResult } from "@/types/quickEvaluation";

import { ScoreBar } from "./ScoreBar";

interface RatingResultCardProps {
    title: string;
    result: RatingAreaResult;
    weight: number;
    averageLabel: string;
    noRatingsLabel: string;
}

export function RatingResultCard({
    title,
    result,
    weight,
    averageLabel,
    noRatingsLabel,
}: RatingResultCardProps) {

    return (
        <Card variant="outlined">

            <View className="gap-3">

                <View className="flex-row items-center justify-between">

                    <AppText variant="title">
                        {title}
                    </AppText>

                    <AppText
                        variant="caption"
                        color="muted"
                    >
                        Weight: {weight}%
                    </AppText>

                </View>

                {result.averageRating !== null ? (
                    <>
                        <View className="flex-row items-end justify-between">

                            <View className="flex-row items-baseline gap-1">
                                <AppText variant="display">
                                    {result.averageRating.toFixed(1)}
                                </AppText>

                                <AppText color="muted">
                                    / 5
                                </AppText>
                            </View>

                            <AppText
                                variant="caption"
                                color="muted"
                            >
                                {averageLabel}
                            </AppText>

                        </View>

                        <ScoreBar score={result.score} />
                    </>
                ) : (
                    <AppText color="muted">
                        {noRatingsLabel}
                    </AppText>
                )}

            </View>

        </Card>
    );
}