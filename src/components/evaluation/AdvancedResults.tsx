
import { useEffect } from "react";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

import {
    AppScreen,
    AppText,
    Button,
} from "@/components/ui";

import { useTheme } from "@/theme";

import { useAdvancedEvaluationFlow } from "@/providers/AdvancedEvaluationFlowProvider";

import {
    prepareAdvancedAdditionalFactorsSummary,
} from "@/utils/advancedEvaluation";

import type {
    AdvancedEvaluationResult,
    AdvancedAdditionalFactorSummaryItem,
    AdvancedFactorImpact,
} from "@/types/advancedEvaluation";


// ============================================
// HELPERS
// ============================================

function formatNumber(value: number): string {
    return new Intl.NumberFormat(undefined, {
        maximumFractionDigits: 2,
    }).format(value);
}


function formatCurrency(
    value: number,
    currency: string
): string {
    return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency,
        maximumFractionDigits: 2,
    }).format(value);
}


// ============================================
// SCORE BAR
// ============================================

function ScoreBar({
    score,
}: {
    score: number | null;
}) {
    const { theme } = useTheme();

    return (
        <View
            className="h-2 overflow-hidden rounded-full"
            style={{ backgroundColor: theme.border }}
        >
            {score !== null && (
                <View
                    className="h-full rounded-full"
                    style={{
                        width: `${Math.min(100, Math.max(0, score))}%`,
                        backgroundColor: theme.primary,
                    }}
                />
            )}
        </View>
    );
}


// ============================================
// RESULT CARD
// ============================================

function ResultCard({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    const { theme } = useTheme();

    return (
        <View
            className="gap-4 rounded-xl border p-4"
            style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
            }}
        >
            <AppText variant="h2">
                {title}
            </AppText>

            {children}
        </View>
    );
}


// ============================================
// RESULT METRIC
// ============================================

function ResultMetric({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <View className="flex-row justify-between gap-3">

            <View className="flex-1">
                <AppText
                    variant="bodySmall"
                    color="muted"
                >
                    {label}
                </AppText>
            </View>

            <View className="flex-1">
                <AppText
                    variant="bodySmall"
                    style={{
                        textAlign: "right",
                        fontWeight: "600",
                    }}
                >
                    {value}
                </AppText>
            </View>

        </View>
    );
}


// ============================================
// AREA SCORE
// ============================================

function AreaScore({
    label,
    score,
    criteria,
}: {
    label: string;
    score: number | null;
    criteria: number;
}) {
    const { t } = useTranslation("evaluation");

    return (
        <View className="gap-2">

            <View className="flex-row items-center justify-between">

                <AppText variant="label">
                    {label}
                </AppText>

                <AppText
                    variant="label"
                    color={score === null ? "muted" : "primary"}
                >
                    {score === null
                        ? t("advanced.results.noScore")
                        : `${Math.round(score)} / 100`}
                </AppText>

            </View>

            <ScoreBar score={score} />

            <AppText variant="caption" color="muted">
                {t("advanced.results.scoredCriteria", {
                    count: criteria,
                })}
            </AppText>

        </View>
    );
}


// ============================================
// ADDITIONAL FACTOR GROUP
// ============================================

function AdditionalFactorGroup({
    title,
    impact,
    items,
    currency,
}: {
    title: string;
    impact: AdvancedFactorImpact | "unknown";
    items: AdvancedAdditionalFactorSummaryItem[] | {
        key: string;
    }[];
    currency: string;
}) {
    const { t } = useTranslation("evaluation");
    const { theme } = useTheme();

    if (items.length === 0) return null;

    const icons = {
        positive: "add-circle-outline",
        negative: "remove-circle-outline",
        neutral: "ellipse-outline",
        unknown: "help-circle-outline",
    } as const;

    return (
        <View className="gap-2">

            <View className="flex-row items-center gap-2">

                <Ionicons
                    name={icons[impact]}
                    size={18}
                    color={theme.primary}
                />

                <AppText variant="label">
                    {title}
                </AppText>

            </View>


            {items.map((item, index) => {

                if (impact === "unknown") {

                    const unknownItem = item as { key: string };

                    return (
                        <ResultMetric
                            key={`${unknownItem.key}-${index}`}
                            label={t(
                                `advanced.additionalFactors.questions.${unknownItem.key}.title`
                            )}
                            value={t("advanced.results.unknown")}
                        />
                    );
                }


                const factor =
                    item as AdvancedAdditionalFactorSummaryItem;

                const label = factor.key === "custom"
                    ? String(factor.value)
                    : t(
                        `advanced.additionalFactors.questions.${factor.key}.title`
                    );

                let value: string;

                if (factor.key === "paidHolidays") {
                    value = `${formatNumber(Number(factor.value))} ${t("advanced.results.daysPerYear")}`;
                } else if (factor.key === "custom") {
                    value = t(
                        `advanced.additionalFactors.impacts.${factor.impact}`
                    );
                } else {
                    value = t(
                        `advanced.additionalFactors.options.${factor.value}`
                    );
                }

                return (
                    <View
                        key={factor.id}
                        className="gap-1"
                    >

                        <ResultMetric
                            label={label}
                            value={value}
                        />

                        {factor.description && (
                            <AppText
                                variant="caption"
                                color="muted"
                            >
                                {factor.description}
                            </AppText>
                        )}

                    </View>
                );
            })}

        </View>
    );
}


// ============================================
// RESULTS COMPONENT
// ============================================

export default function AdvancedResults() {

    const router = useRouter();

    const { t } = useTranslation("evaluation");

    const { theme } = useTheme();

    const { result } = useAdvancedEvaluationFlow();


    // ========================================
    // ROUTE PROTECTION
    // ========================================

    useEffect(() => {

        if (!result) {
            router.replace("/evaluation/advanced-setup");
        }

    }, [result, router]);


    if (!result) return null;


    // ========================================
    // RESULT DATA
    // ========================================

    const { areaResults, overallScore, verdict, input } = result;

    const { financial, career, satisfaction } = areaResults;

    const { currency, mainGoal, weights, minimumHourlyEarnings } =
        input.personalisation;


    const financialTargetStatus =
        minimumHourlyEarnings === null
            ? t("advanced.results.targetNotSet")
            : financial.financialRequirementMet === true
                ? t("advanced.results.targetMet")
                : financial.financialRequirementMet === false
                    ? t("advanced.results.targetNotMet")
                    : t("advanced.results.targetUnavailable");


    const additionalSummary =
        prepareAdvancedAdditionalFactorsSummary(
            input.additionalFactors
        );


    // ========================================
    // RENDER
    // ========================================

    return (
        <AppScreen scrollable>

            <View className="flex-1 gap-5 px-4 py-6">

                {/* ================================== */}
                {/* INTRODUCTION */}
                {/* ================================== */}

                <View className="gap-2">

                    <AppText variant="h1">
                        {t("advanced.results.title")}
                    </AppText>

                    <AppText color="muted">
                        {t("advanced.results.description")}
                    </AppText>

                </View>


                {/* ================================== */}
                {/* OVERALL RESULT */}
                {/* ================================== */}

                <View
                    className="items-center gap-3 rounded-2xl border p-6"
                    style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                    }}
                >

                    <AppText
                        variant="label"
                        color="muted"
                    >
                        {t("advanced.results.overallScore")}
                    </AppText>


                    <AppText
                        variant="h1"
                        color={overallScore === null ? "muted" : "primary"}
                        style={{
                            fontSize: 44,
                            lineHeight: 52,
                        }}
                    >
                        {overallScore === null
                            ? "—"
                            : `${Math.round(overallScore)}/100`}
                    </AppText>


                    <AppText
                        variant="title"
                        color="primary"
                        align="center"
                    >
                        {verdict
                            ? t(`advanced.results.verdicts.${verdict}`)
                            : t("advanced.results.noVerdict")}
                    </AppText>


                    <AppText
                        variant="bodySmall"
                        color="muted"
                        align="center"
                    >
                        {overallScore === null
                            ? t("advanced.results.scoreUnavailable")
                            : t("advanced.results.verdictDescription")}
                    </AppText>

                </View>


                {/* ================================== */}
                {/* FINANCIAL */}
                {/* ================================== */}

                <ResultCard
                    title={t("advanced.results.areas.financial")}
                >

                    <View className="gap-1">

                        <AppText
                            variant="caption"
                            color="muted"
                            align="center"
                        >
                            {t("advanced.results.effectiveHourlyEarnings")}
                        </AppText>


                        <AppText
                            variant="h1"
                            color="primary"
                            align="center"
                        >
                            {financial.effectiveHourlyEarnings === null
                                ? "—"
                                : formatCurrency(
                                    financial.effectiveHourlyEarnings,
                                    currency
                                )}
                        </AppText>

                    </View>


                    <AreaScore
                        label={t("advanced.results.financialScore")}
                        score={financial.financialScore}
                        criteria={financial.financialScore === null ? 0 : 1}
                    />


                    <ResultMetric
                        label={t("advanced.results.totalIncome")}
                        value={
                            financial.totalIncomeAfterTax === null
                                ? t("advanced.results.unavailable")
                                : formatCurrency(
                                    financial.totalIncomeAfterTax,
                                    currency
                                )
                        }
                    />


                    <ResultMetric
                        label={t("advanced.results.totalExpenses")}
                        value={
                            financial.totalJobExpenses === null
                                ? t("advanced.results.unavailable")
                                : formatCurrency(
                                    financial.totalJobExpenses,
                                    currency
                                )
                        }
                    />


                    <ResultMetric
                        label={t("advanced.results.netEarnings")}
                        value={
                            financial.netEarningsAfterJobExpenses === null
                                ? t("advanced.results.unavailable")
                                : formatCurrency(
                                    financial.netEarningsAfterJobExpenses,
                                    currency
                                )
                        }
                    />


                    <ResultMetric
                        label={t("advanced.results.committedHours")}
                        value={
                            financial.totalCommittedHours === null
                                ? t("advanced.results.unavailable")
                                : `${formatNumber(financial.totalCommittedHours)} h`
                        }
                    />


                    <View className="gap-1">

                        <AppText variant="caption" color="muted">
                            {t("advanced.results.financialTarget")}
                        </AppText>

                        <AppText variant="label">
                            {financialTargetStatus}
                        </AppText>

                        {minimumHourlyEarnings !== null && (
                            <AppText variant="bodySmall" color="muted">
                                {t("advanced.results.minimumTarget", {
                                    target: formatCurrency(
                                        minimumHourlyEarnings,
                                        currency
                                    ),
                                })}
                            </AppText>
                        )}

                    </View>

                </ResultCard>


                {/* ================================== */}
                {/* CAREER */}
                {/* ================================== */}

                <ResultCard
                    title={t("advanced.results.areas.career")}
                >

                    <AreaScore
                        label={t("advanced.results.careerScore")}
                        score={career.score}
                        criteria={career.scoredCriteria}
                    />

                </ResultCard>


                {/* ================================== */}
                {/* SATISFACTION */}
                {/* ================================== */}

                <ResultCard
                    title={t("advanced.results.areas.satisfaction")}
                >

                    <AreaScore
                        label={t("advanced.results.satisfactionScore")}
                        score={satisfaction.score}
                        criteria={satisfaction.scoredCriteria}
                    />

                </ResultCard>


                {/* ================================== */}
                {/* WEIGHTS */}
                {/* ================================== */}

                <ResultCard
                    title={t("advanced.results.priorityBreakdown")}
                >

                    <ResultMetric
                        label={t("advanced.results.areas.financial")}
                        value={`${weights.financial}%`}
                    />

                    <ResultMetric
                        label={t("advanced.results.areas.career")}
                        value={`${weights.career}%`}
                    />

                    <ResultMetric
                        label={t("advanced.results.areas.satisfaction")}
                        value={`${weights.satisfaction}%`}
                    />

                    <ResultMetric
                        label={t("advanced.results.mainPriority")}
                        value={t(`advanced.setup.goals.${mainGoal}`)}
                    />

                </ResultCard>


                {/* ================================== */}
                {/* ADDITIONAL FACTORS */}
                {/* ================================== */}

                <ResultCard
                    title={t("advanced.results.additionalFactors")}
                >

                    {additionalSummary === null ? (

                        <AppText color="muted">
                            {t("advanced.additionalFactors.skipped")}
                        </AppText>

                    ) : (

                        <View className="gap-4">

                            <AdditionalFactorGroup
                                title={t("advanced.additionalFactors.impacts.positive")}
                                impact="positive"
                                items={additionalSummary.positive}
                                currency={currency}
                            />

                            <AdditionalFactorGroup
                                title={t("advanced.additionalFactors.impacts.negative")}
                                impact="negative"
                                items={additionalSummary.negative}
                                currency={currency}
                            />

                            <AdditionalFactorGroup
                                title={t("advanced.additionalFactors.impacts.neutral")}
                                impact="neutral"
                                items={additionalSummary.neutral}
                                currency={currency}
                            />

                            <AdditionalFactorGroup
                                title={t("advanced.results.unknownFactors")}
                                impact="unknown"
                                items={additionalSummary.unknown}
                                currency={currency}
                            />

                            {(
                                additionalSummary.positive.length === 0 &&
                                additionalSummary.negative.length === 0 &&
                                additionalSummary.neutral.length === 0 &&
                                additionalSummary.unknown.length === 0
                            ) && (
                                <AppText color="muted">
                                    {t("advanced.results.noAdditionalFactors")}
                                </AppText>
                            )}

                        </View>

                    )}

                </ResultCard>


                {/* ================================== */}
                {/* FINISH */}
                {/* ================================== */}

                <Button
                    fullWidth
                    size="lg"
                    onPress={() => router.replace("/")}
                >
                    {t("advanced.results.finish")}
                </Button>

            </View>

        </AppScreen>
    );
}
