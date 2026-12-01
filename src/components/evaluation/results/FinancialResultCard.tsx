import { View } from "react-native";

import { useTranslation } from "react-i18next";

import {
    AppText,
    Card,
} from "@/components/ui";

import { useTheme } from "@/theme";

import type { FinancialAreaResult } from "@/types/quickEvaluation";

import { ScoreBar } from "./ScoreBar";

interface FinancialResultCardProps {
    result: FinancialAreaResult;
    weight: number;
    formattedHourlyEarnings: string;
    period: string;
    currencyFormat: Intl.NumberFormat;
}

export function FinancialResultCard({
    result,
    weight,
    formattedHourlyEarnings,
    period,
    currencyFormat
}: FinancialResultCardProps) {

    const { t } = useTranslation("evaluation");

    const { theme } = useTheme();

    return (
        <Card variant="outlined">

            <View className="gap-3">

                <View className="flex-row justify-between items-center">

                    <AppText variant="title">
                        {t("quick.results.financial.title")}
                    </AppText>

                    <AppText
                        variant="caption"
                        color="muted"
                    >
                        {t("quick.results.weight", {
                            value: weight,
                        })}
                    </AppText>

                </View>


                <View className="gap-1">

                    <AppText
                        variant="caption"
                        color="muted"
                    >
                        {t("quick.results.financial.hourlyEarnings")}
                    </AppText>

                    <View className="flex-row items-baseline gap-1">

                        <AppText variant="display">
                            {formattedHourlyEarnings}
                        </AppText>

                        <AppText color="muted">
                            / hour
                        </AppText>

                    </View>

                </View>


                {result.financialScore !== null ? (
                    <View className="gap-2">

                        <View className="flex-row justify-between">

                            <AppText
                                variant="caption"
                                color="muted"
                            >
                                {t("quick.results.financial.score")}
                            </AppText>

                            <AppText variant="caption">
                                {Math.round(result.financialScore)} / 100
                            </AppText>

                        </View>

                        <ScoreBar score={result.financialScore} />

                    </View>
                ) : (
                    <AppText
                        variant="caption"
                        color="muted"
                    >
                        {t("quick.results.financial.targetMissing")}
                    </AppText>
                )}


                <View
                    className="gap-1 pt-2"
                    style={{
                        borderTopWidth: 1,
                        borderTopColor: theme.border,
                    }}
                >

                    <View className="flex-row justify-between">

                        <AppText
                            variant="caption"
                            color="muted"
                        >
                            {t("quick.results.financial.netEarnings")}
                        </AppText>

                        <AppText variant="caption">
                           {currencyFormat.format(result.netEarningsAfterJobExpenses)}
                        </AppText>

                    </View>

                    <View className="flex-row justify-between">

                        <AppText
                            variant="caption"
                            color="muted"
                        >
                            {t("quick.results.financial.totalHours")}
                        </AppText>

                        <AppText variant="caption">
                            {result.totalHours} / {period}
                        </AppText>

                    </View>

                </View>

            </View>

        </Card>
    );
}