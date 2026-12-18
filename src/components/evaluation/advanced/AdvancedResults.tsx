
import { useEffect, useState } from "react";
import { View, Platform, Share } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import OverallResultCard from "@/components/evaluation/shared/OverallResultCard";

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
    AdvancedAdditionalFactorSummaryItem,
} from "@/types/advancedEvaluation";
import EvaluationResultActions from "@/components/evaluation/shared/EvaluationResultActions";
import {
    createAdvancedEvaluationShareSummary,
} from "@/utils/sharing/advancedEvaluationShare";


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
// ADDITIONAL FACTOR ITEM
// ============================================

function AdditionalFactorItem({
    factor,
}: {
    factor: AdvancedAdditionalFactorSummaryItem;
}) {
    const { t } = useTranslation("evaluation");
    const { theme } = useTheme();

    const isPositive = factor.impact === "positive";

    const iconName = isPositive
        ? "thumbs-up-outline"
        : "thumbs-down-outline";

    const iconColor = isPositive
        ? theme.success
        : theme.warning;

    const label = factor.key === "custom"
        ? String(factor.value)
        : t(
            `advanced.additionalFactors.questions.${factor.key}.title`
        );

    let detail: string | null = null;

    switch (factor.key) {
        case "paidHolidays":
            if (factor.amount !== undefined) {
                detail = `${formatNumber(factor.amount)} ${t(
                    "advanced.results.daysPerMonth",
                    { defaultValue: "days/month" }
                )}`;
            }
            break;

        case "pensionContribution":
            if (factor.amount !== undefined) {
                detail = `${formatNumber(factor.amount)}%`;
            }
            break;

        case "relocationAssistance":
            if (factor.value !== "none") {
                detail = t(
                    `advanced.additionalFactors.options.${factor.value}`
                );
            }
            break;

        case "contractStability":
            detail = t(
                `advanced.additionalFactors.options.${factor.value}`
            );
            break;

        case "custom":
            detail = factor.description?.trim() || null;
            break;

        default:
            break;
    }

    return (
        <View className="flex-row items-start gap-3">

            <View className="pt-0.5">
                <Ionicons
                    name={iconName}
                    size={21}
                    color={iconColor}
                />
            </View>

            <View className="flex-1 gap-1">

                <AppText variant="label">
                    {label}
                </AppText>

                {detail && (
                    <AppText
                        variant="caption"
                        color="muted"
                    >
                        {detail}
                    </AppText>
                )}

            </View>

        </View>
    );
}


// ============================================
// ADDITIONAL FACTORS LIST
// ============================================

function AdditionalFactorsList({
    items,
}: {
    items: AdvancedAdditionalFactorSummaryItem[];
}) {
    const { theme } = useTheme();

    return (
        <View className="gap-3">

            {items.map((factor, index) => (
                <View
                    key={factor.id}
                    className="gap-3"
                >

                    {index > 0 && (
                        <View
                            className="h-px w-full"
                            style={{
                                backgroundColor: theme.divider,
                            }}
                        />
                    )}

                    <AdditionalFactorItem factor={factor} />

                </View>
            ))}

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

    const [includeFinancialDetails, setIncludeFinancialDetails] = useState(false);

    const [shareFeedback, setShareFeedback] = useState("");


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

    const { currency, mainGoal, minimumHourlyEarnings } = input.personalisation;


    const financialTargetStatus =
        minimumHourlyEarnings === null
            ? t("advanced.results.targetNotSet")
            : financial.financialRequirementMet === true
                ? t("advanced.results.targetMet")
                : financial.financialRequirementMet === false
                    ? t("advanced.results.targetNotMet")
                    : t("advanced.results.targetUnavailable");

    const financialTargetColor =
    financial.financialRequirementMet === true
        ? theme.success
        : financial.financialRequirementMet === false
            ? theme.warning
            : theme.muted;

const financialTargetIcon =
    financial.financialRequirementMet === true
        ? "checkmark-circle"
        : financial.financialRequirementMet === false
            ? "alert-circle"
            : "information-circle-outline";


    const additionalSummary =
        prepareAdvancedAdditionalFactorsSummary(
            input.additionalFactors
        );

    const additionalFactors = additionalSummary
    ? [
        ...additionalSummary.positive,
        ...additionalSummary.negative,
    ]
    : [];

    // ========================================
// SHARE SUMMARY
// ========================================

function createShareSummary(): string {

    const financialDetails = includeFinancialDetails
        ? [
            {
                label: t("advanced.results.effectiveHourlyEarnings"),
                value:
                    financial.effectiveHourlyEarnings === null
                        ? t("advanced.results.unavailable")
                        : formatCurrency(
                            financial.effectiveHourlyEarnings,
                            currency
                        ),
            },
            {
                label: t("advanced.results.totalIncome"),
                value:
                    financial.totalIncomeAfterTax === null
                        ? t("advanced.results.unavailable")
                        : formatCurrency(
                            financial.totalIncomeAfterTax,
                            currency
                        ),
            },
            {
                label: t("advanced.results.totalExpenses"),
                value:
                    financial.totalJobExpenses === null
                        ? t("advanced.results.unavailable")
                        : formatCurrency(
                            financial.totalJobExpenses,
                            currency
                        ),
            },
            {
                label: t("advanced.results.netEarnings"),
                value:
                    financial.netEarningsAfterJobExpenses === null
                        ? t("advanced.results.unavailable")
                        : formatCurrency(
                            financial.netEarningsAfterJobExpenses,
                            currency
                        ),
            },
            {
                label: t("advanced.results.committedHours"),
                value:
                    financial.totalCommittedHours === null
                        ? t("advanced.results.unavailable")
                        : `${formatNumber(financial.totalCommittedHours)} h`,
            },
            {
                label: t("advanced.results.financialTarget"),
                value: financialTargetStatus,
            },
        ]
        : undefined;

    return createAdvancedEvaluationShareSummary({
        overallScore,
        verdictLabel: verdict
            ? t(`advanced.results.verdicts.${verdict}`)
            : null,
        mainPriority: t(`advanced.setup.goals.${mainGoal}`),

        areaScores: {
            financial: financial.financialScore,
            career: career.score,
            satisfaction: satisfaction.score,
        },

        financialDetails,

        labels: {
            title: t("advanced.results.title"),
            overallScore: t("advanced.results.overallScore"),
            unavailable: t("advanced.results.unavailable"),
            mainPriority: t("advanced.results.mainPriority"),
            areaBreakdown: t(
                "advanced.results.share.areaBreakdown",
                { defaultValue: "Evaluation breakdown" }
            ),
            financial: t("advanced.results.areas.financial"),
            career: t("advanced.results.areas.career"),
            satisfaction: t("advanced.results.areas.satisfaction"),
            financialDetails: t(
                "advanced.results.share.financialDetails",
                { defaultValue: "Financial details" }
            ),
            footer: t(
                "advanced.results.share.footer",
                { defaultValue: "Created with Worth It" }
            ),
        },
    });
}


// ========================================
// SHARE HANDLER
// ========================================

async function handleShare() {

    const message = createShareSummary();

    const shareTitle = t("advanced.results.title");

    setShareFeedback("");

    try {

        // WEB SHARING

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

                // Native browser sharing, when available.
                if (webNavigator.share) {

                    await webNavigator.share({
                        title: shareTitle,
                        text: message,
                    });

                    return;
                }

                // Clipboard fallback.
                if (webNavigator.clipboard?.writeText) {

                    await webNavigator.clipboard.writeText(message);

                    setShareFeedback(
                        t("advanced.results.share.copied", {
                            defaultValue: "Copied to clipboard.",
                        })
                    );

                    return;
                }
            }

            setShareFeedback(
                t("advanced.results.share.unavailable", {
                    defaultValue: "Sharing is unavailable on this device.",
                })
            );

            return;
        }

        // ANDROID / IOS SHARING

        await Share.share({
            title: shareTitle,
            message,
        });

    } catch (error) {

        console.error("Failed to share advanced evaluation:", error);

        setShareFeedback(
            t("advanced.results.share.failed", {
                defaultValue: "Unable to share this result.",
            })
        );
    }
}


// ========================================
// SAVE HANDLER (TEMPORARY)
// ========================================

function handleSave() {
    console.log("Save Advanced Evaluation: Firebase implementation pending.");
}


// ========================================
// FINISH HANDLER
// ========================================

function handleFinish() {
    router.replace("/");
}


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


               {/*OVERALL RESULT */}

                <OverallResultCard
                    score={overallScore}
                    verdictLabel={ verdict
                      ? t(`advanced.results.verdicts.${verdict}`)
                      : t("advanced.results.noVerdict")}
                    priorityLabel={t("advanced.results.mainPriority")}
                    priorityValue={t(`advanced.setup.goals.${mainGoal}`)}
                />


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

                    <View
    className="h-px w-full"
    style={{ backgroundColor: theme.divider }}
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

                    <View
    className="h-px w-full"
    style={{ backgroundColor: theme.divider }}
/>


                    <View className="gap-2">

    <AppText variant="caption" color="muted">
        {t("advanced.results.financialTarget")}
    </AppText>

    <View className="flex-row items-center gap-2">

        <Ionicons
            name={financialTargetIcon as any}
            size={20}
            color={financialTargetColor}
        />

        <AppText
            variant="label"
            style={{ color: financialTargetColor }}
        >
            {financialTargetStatus}
        </AppText>

    </View>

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
                {/* ADDITIONAL FACTORS */}
                {/* ================================== */}

                <ResultCard
    title={t("advanced.results.additionalFactors")}
>
    {additionalFactors.length === 0 ? (
        <AppText color="muted">
            {t("advanced.results.noAdditionalFactors")}
        </AppText>
    ) : (
        <AdditionalFactorsList
            items={additionalFactors}
        />
    )}
</ResultCard>


               {/* ================================== */}
{/* RESULT ACTIONS */}
{/* ================================== */}

<EvaluationResultActions
    title={t("advanced.results.share.title", {
        defaultValue: "Share or save your result",
    })}
    description={t("advanced.results.share.description", {
        defaultValue: "Keep or share your evaluation.",
    })}

    includeFinancialDetails={includeFinancialDetails}
    onIncludeFinancialDetailsChange={setIncludeFinancialDetails}

    financialDetailsLabel={t(
        "advanced.results.share.includeFinancialDetails",
        { defaultValue: "Include financial details" }
    )}
    financialDetailsDescription={t(
        "advanced.results.share.financialDetailsDescription",
        {
            defaultValue: "Include your earnings, income, expenses and working hours.",
        }
    )}

    onShare={handleShare}
    onSave={handleSave}
    onFinish={handleFinish}

    shareLabel={t("advanced.results.share.button", {
        defaultValue: "Share result",
    })}
    saveLabel={t("advanced.results.share.save", {
        defaultValue: "Save result",
    })}
    finishLabel={t("advanced.results.finish", {
        defaultValue: "Finish",
    })}

    shareFeedback={shareFeedback}
/>

            </View>

        </AppScreen>
    );
}
