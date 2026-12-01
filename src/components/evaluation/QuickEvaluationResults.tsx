import { useState } from "react";
import {Platform, Share, View} from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import {AppScreen, AppText, Button} from "@/components/ui";

import { useTheme } from "@/theme";

import { useQuickEvaluationFlow } from "@/providers/QuickEvaluationFlowProvider";
import { RatingResultCard } from "@/components/evaluation/results/RatingResultCard";
import { FinancialResultCard } from "@/components/evaluation/results/FinancialResultCard";
import { OverallResultCard } from "@/components/evaluation/results/OverallResultCard";
import { ShareEvaluationCard } from "@/components/evaluation/results/ShareEvaluationCard";
import {AreaStatusList, type AreaStatusItem, type AreaStatusTone} from "@/components/evaluation/results/AreaStatusList";

import type { QuickEvaluationResult } from "@/types/quickEvaluation";


// ============================================
// MAIN RESULTS SCREEN
// ============================================

export default function QuickEvaluationResults() {

    const router = useRouter();

    const { t } = useTranslation("evaluation");

    const { theme } = useTheme();

    const { result } = useQuickEvaluationFlow();

    const [includeHourlyEarnings, setIncludeHourlyEarnings] =
        useState(false);

    const [shareFeedback, setShareFeedback] =
        useState("");

    if (!result) { return null;}

    const financialRequirementIsBlocking =
    result.areaResults.financial.financialRequirementMet === false &&
    result.preferences.mainGoal !== "careerGrowth";

    // ========================================
    // FORMATTING
    // ========================================

    const currencyFormat = new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: result.preferences.currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    const formattedHourlyEarnings = currencyFormat.format(
        result.areaResults.financial.effectiveHourlyEarnings
    );

    const financialResult = result.areaResults.financial;


    // ========================================
    // UNAVAILABLE SCORE REASON
    // ========================================

    const unavailableReason =
        result.preferences.minimumHourlyEarnings === null
            ? t("quick.results.overall.targetMissing")
            : t("quick.results.overall.areaUnavailable");

    const verdictLabel = financialRequirementIsBlocking
    ? t("quick.results.overall.requirementsNotMet")
    : result.verdict
        ? t(`quick.results.verdicts.${result.verdict}`)
        : null;

    const displayedUnavailableReason =
    result.overallScore === null && !financialRequirementIsBlocking
        ? unavailableReason
        : null;

    // ========================================
// AREA STATUSES
// ========================================

function getRatingStatus(
    score: number | null | undefined
): { tone: AreaStatusTone; label: string } {

    if (score === undefined) {
        return {
            tone: "neutral",
            label: t("quick.results.areaStatus.notEvaluated"),
        };
    }

    if (score === null) {
        return {
            tone: "neutral",
            label: t("quick.results.areaStatus.notRated"),
        };
    }

    if (score >= 75) {
        return {
            tone: "positive",
            label: t("quick.results.areaStatus.good"),
        };
    }

    if (score >= 50) {
        return {
            tone: "warning",
            label: t("quick.results.areaStatus.fair"),
        };
    }

    return {
        tone: "negative",
        label: t("quick.results.areaStatus.needsAttention"),
    };
}

const financialStatus: AreaStatusItem = {
    area: "financial",
    title: t("quick.results.financial.title"),
    tone:
        financialResult.financialRequirementMet === null
            ? "neutral"
            : financialResult.financialRequirementMet
                ? "positive"
                : financialRequirementIsBlocking
                    ? "negative"
                    : "warning",
    label:
        financialResult.financialRequirementMet === null
            ? t("quick.results.areaStatus.targetNotSet")
            : financialResult.financialRequirementMet
                ? t("quick.results.areaStatus.targetMet")
                : t("quick.results.areaStatus.belowTarget"),
};

const learningRating = getRatingStatus(
    result.areaResults.learning?.score
);

const satisfactionRating = getRatingStatus(
    result.areaResults.satisfaction?.score
);

const areaStatuses: AreaStatusItem[] = [
    financialStatus,
    {
        area: "learning",
        title: t("quick.results.learning.title"),
        ...learningRating,
    },
    {
        area: "satisfaction",
        title: t("quick.results.satisfaction.title"),
        ...satisfactionRating,
    },
];


    // ========================================
    // SHARE SUMMARY
    // ========================================

    function createShareSummary(): string {
        if(!result) return "no data available"

        const lines: string[] = [
            t("quick.results.title"),
            "",
        ];

        if (result.overallScore !== null) {
    lines.push(
        `${t("quick.results.overall.score")}: ${Math.round(result.overallScore)} / 100`
    );
}

if (verdictLabel) {
    lines.push(verdictLabel);
} else if (result.overallScore === null) {
    lines.push(t("quick.results.overall.unavailable"));
}

        lines.push("");

        if (includeHourlyEarnings) {
            lines.push(
                `${t("quick.results.financial.hourlyEarnings")}: ${formattedHourlyEarnings} / hour`
            );
        } else {
            lines.push(
                t("quick.results.financial.title")
            );
        }

        if (result.areaResults.learning) {
            const average = result.areaResults.learning.averageRating;

            lines.push(
                `${t("quick.results.learning.title")}: ${
                    average === null ? "—" : `${average.toFixed(1)} / 5`
                }`
            );
        }

        if (result.areaResults.satisfaction) {
            const average = result.areaResults.satisfaction.averageRating;

            lines.push(
                `${t("quick.results.satisfaction.title")}: ${
                    average === null ? "—" : `${average.toFixed(1)} / 5`
                }`
            );
        }

        lines.push("");
        lines.push("Created with Worth It");

        return lines.join("\n");
    }


    // ========================================
    // SHARE HANDLER
    // ========================================

    async function handleShare() {

        const message = createShareSummary();

        setShareFeedback("");

        try {

            if (Platform.OS === "web") {

                if (typeof navigator !== "undefined") {

                    const webNavigator = navigator as Navigator & {
                        share?: (data: {
                            title?: string;
                            text?: string;
                        }) => Promise<void>;

                        clipboard?: {
                            writeText: (text: string) => Promise<void>;
                        };
                    };

                    if (webNavigator.share) {

                        await webNavigator.share({
                            title: t("quick.results.title"),
                            text: message,
                        });

                        return;
                    }

                    if (webNavigator.clipboard?.writeText) {

                        await webNavigator.clipboard.writeText(message);

                        setShareFeedback(
                            t("quick.results.share.copied")
                        );

                        return;
                    }
                }

                setShareFeedback(
                    t("quick.results.share.unavailable")
                );

                return;
            }

            await Share.share({
                title: t("quick.results.title"),
                message,
            });

        } catch (error) {

            console.error("Failed to share evaluation:", error);

        }
    }


    // ========================================
    // RENDER
    // ========================================

    return (

        <AppScreen scrollable>

            <View className="flex-1 gap-4 py-6">

                {/* ================================= */}
                {/* INTRODUCTION */}
                {/* ================================= */}

                <View className="gap-1">

                    <AppText variant="h1">
                        {t("quick.results.title")}
                    </AppText>

                    <AppText color="muted">
                        {t("quick.results.overall.basedOn")}
                    </AppText>

                </View>


                {/* ================================= */}
                {/* OVERALL RESULT */}
                {/* ================================= */}

                <OverallResultCard
                  score={result.overallScore}
                  verdictLabel={verdictLabel}
                  unavailableReason={displayedUnavailableReason}
                />

                <AreaStatusList areas={areaStatuses} />

                {/* ================================= */}
                {/* FINANCIAL */}
                {/* ================================= */}

                <FinancialResultCard
                   result={financialResult}
                   weight={result.preferences.weights.financial}
                   formattedHourlyEarnings={formattedHourlyEarnings}
                   currencyFormat={currencyFormat}
                   period={result.input.financial.period}
                />


                {/* ================================= */}
                {/* LEARNING */}
                {/* ================================= */}

                {result.areaResults.learning && (
                    <RatingResultCard
                        title={t("quick.results.learning.title")}
                        result={result.areaResults.learning}
                        weight={result.preferences.weights.learning}
                        averageLabel={t("quick.results.learning.average")}
                        noRatingsLabel={t("quick.results.learning.noRatings")}
                    />
                )}


                {/* ================================= */}
                {/* SATISFACTION */}
                {/* ================================= */}

                {result.areaResults.satisfaction && (
                    <RatingResultCard
                        title={t("quick.results.satisfaction.title")}
                        result={result.areaResults.satisfaction}
                        weight={result.preferences.weights.satisfaction}
                        averageLabel={t("quick.results.satisfaction.average")}
                        noRatingsLabel={t("quick.results.satisfaction.noRatings")}
                    />
                )}


                {/* ================================= */}
                {/* SHARE */}
                {/* ================================= */}

               <ShareEvaluationCard
                  includeHourlyEarnings={includeHourlyEarnings}
                  onIncludeHourlyEarningsChange={setIncludeHourlyEarnings}
                  onShare={handleShare}
                  shareFeedback={shareFeedback}
                />

                {/* ================================= */}
                {/* NEW EVALUATION */}
                {/* ================================= */}

                <Button
                    variant="outline"
                    fullWidth
                    onPress={() =>
                        router.replace("/evaluation/quick-setup")
                    }
                >
                    {t("quick.results.newEvaluation")}
                </Button>

            </View>

        </AppScreen>
    );
}
