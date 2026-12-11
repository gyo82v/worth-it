
import type { ReactNode } from "react";

import {
    Pressable,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useFormContext } from "react-hook-form";

import {
    AppText,
} from "@/components/ui";

import {
    useTheme,
} from "@/theme";

import type {
    AdvancedAdditionalFactorAnswer,
    AdvancedEvaluationFormValues,
    AdvancedFactorImpact,
    AdvancedRatingFormAnswer,
    AdvancedYesNoFormAnswer,
} from "@/types/advancedEvaluation";


// ============================================
// TYPES
// ============================================

export type AdvancedReviewStep = 0 | 1 | 2 | 3;

interface AdvancedReviewSectionProps {
    onEdit: (step: AdvancedReviewStep) => void;
}


interface ReviewRowProps {
    label: string;
    value: string;
}


interface ReviewCardProps {
    title: string;
    onEdit: () => void;
    editLabel: string;
    children: ReactNode;
}


// ============================================
// REVIEW ROW
// ============================================

function ReviewRow({
    label,
    value,
}: ReviewRowProps) {

    return (
        <View className="flex-row justify-between gap-3 py-1">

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
// REVIEW CARD
// ============================================

function ReviewCard({
    title,
    onEdit,
    editLabel,
    children,
}: ReviewCardProps) {

    const { theme } = useTheme();

    return (
        <View
            className="gap-3 rounded-xl border p-4"
            style={{
                borderColor: theme.border,
                backgroundColor: theme.surface,
            }}
        >

            <View className="flex-row items-center justify-between">

                <AppText variant="h2">
                    {title}
                </AppText>

                <Pressable
                    onPress={onEdit}
                    accessibilityRole="button"
                    className="flex-row items-center gap-1 py-1"
                >
                    <Ionicons
                        name="pencil-outline"
                        size={15}
                        color={theme.primary}
                    />

                    <AppText
                        variant="caption"
                        color="primary"
                    >
                        {editLabel}
                    </AppText>
                </Pressable>

            </View>

            <View className="gap-2">
                {children}
            </View>

        </View>
    );
}


// ============================================
// COMPONENT
// ============================================

export default function AdvancedReviewSection({
    onEdit,
}: AdvancedReviewSectionProps) {

    const { getValues } =
        useFormContext<AdvancedEvaluationFormValues>();

    const { t } = useTranslation("evaluation");


    // Read the latest form values.
    const values = getValues();

    const {
        financial,
        career,
        satisfaction,
        additionalFactors,
        personalisation,
    } = values;


    // ========================================
    // FORMATTING HELPERS
    // ========================================

    const notProvided = t("advanced.review.notProvided");

    const unknownLabel = t("advanced.review.unknown");

    const notApplicableLabel =
        t("advanced.review.notApplicable");

    const notRelevantLabel = t("advanced.career.answerStates.notRelevant",{ defaultValue: "Not relevant" });


    function formatAmount(value: string): string {

        if (!value.trim()) return notProvided;

        return `${value} ${personalisation.currency}`;
    }


    function formatHours(value: string): string {

        if (!value.trim()) return notProvided;

        return `${value} h`;
    }


    function formatNumericAnswer(value: string): string {

        if (value === "unknown") return unknownLabel;

        if (value === "notApplicable") {
            return notApplicableLabel;
        }

        return formatAmount(value);
    }


    function formatTimeAnswer(value: string): string {

        if (value === "unknown") return unknownLabel;

        if (value === "notApplicable") {
            return notApplicableLabel;
        }

        return formatHours(value);
    }


    function formatRating(value: AdvancedRatingFormAnswer): string {

    if (value === null) return notProvided;

    if (value === "excluded") return notRelevantLabel;

    return `${value}/5`;
    }


    function formatAcademicCredits(value: AdvancedYesNoFormAnswer): string {

    if (value === null) return notProvided;

    if (value === "excluded") return notRelevantLabel;

    return t(
        `advanced.career.questions.academicCredits.options.${value}`
    );
}


    function formatImpact(impact: AdvancedFactorImpact): string {

        return t(`advanced.additionalFactors.impacts.${impact}`);
    }


    function formatFactorAnswer<T extends string>(
        answer: AdvancedAdditionalFactorAnswer<T>,
        formatValue: (value: T) => string
    ): string {

        if (answer === null) return notProvided;

        if (!("impact" in answer)) return unknownLabel;

        return `${formatValue(answer.value)} · ${formatImpact(answer.impact)}`;
    }


    // ========================================
    // RENDER
    // ========================================

    return (
        <View className="gap-4">

            {/* ================================== */}
            {/* INTRODUCTION */}
            {/* ================================== */}

            <View className="gap-1">

                <AppText variant="bodySmall" color="muted">
                    {t("advanced.review.description")}
                </AppText>

            </View>


            {/* ================================== */}
            {/* FINANCIAL */}
            {/* ================================== */}

            <ReviewCard
                title={t("advanced.financial.title")}
                editLabel={t("advanced.review.edit")}
                onEdit={() => onEdit(0)}
            >

                {/* Personalisation */}

                <ReviewRow
                    label={t("advanced.review.priority")}
                    value={t(`advanced.setup.goals.${personalisation.mainGoal}`)}
                />

                <ReviewRow
                    label={t("advanced.review.minimumHourlyEarnings")}
                    value={
                        personalisation.minimumHourlyEarnings.trim()
                            ? `${personalisation.minimumHourlyEarnings} ${personalisation.currency}`
                            : notProvided
                    }
                />


                {/* Period */}

                <ReviewRow
                    label={t("advanced.review.period")}
                    value={t(`advanced.financial.period.${financial.period}`)}
                />


                {/* Income */}

                <AppText variant="label">
                    {t("advanced.financial.income.title")}
                </AppText>

                <ReviewRow
                    label={t("advanced.financial.income.baseSalary.label")}
                    value={formatAmount(financial.income.baseSalaryAfterTax)}
                />

                <ReviewRow
                    label={t("advanced.financial.income.bonuses.label")}
                    value={formatNumericAnswer(financial.income.bonuses)}
                />

                <ReviewRow
                    label={t("advanced.financial.income.tipsAndCommissions.label")}
                    value={formatNumericAnswer(financial.income.tipsAndCommissions)}
                />

                {financial.income.customIncome.map((entry) => (
                    <ReviewRow
                        key={entry.id}
                        label={entry.name || t("advanced.financial.custom.entry")}
                        value={formatAmount(entry.amount)}
                    />
                ))}


                {/* Expenses */}

                <AppText variant="label">
                    {t("advanced.financial.expenses.title")}
                </AppText>

                <ReviewRow
                    label={t("advanced.financial.expenses.transport.label")}
                    value={formatNumericAnswer(financial.expenses.transport)}
                />

                <ReviewRow
                    label={t("advanced.financial.expenses.meals.label")}
                    value={formatNumericAnswer(financial.expenses.meals)}
                />

                <ReviewRow
                    label={t("advanced.financial.expenses.uniformAndEquipment.label")}
                    value={formatNumericAnswer(financial.expenses.uniformAndEquipment)}
                />

                <ReviewRow
                    label={t("advanced.financial.expenses.trainingAndCertifications.label")}
                    value={formatNumericAnswer(financial.expenses.trainingAndCertifications)}
                />

                {financial.expenses.customExpenses.map((entry) => (
                    <ReviewRow
                        key={entry.id}
                        label={entry.name || t("advanced.financial.custom.entry")}
                        value={formatAmount(entry.amount)}
                    />
                ))}


                {/* Time */}

                <AppText variant="label">
                    {t("advanced.financial.time.title")}
                </AppText>

                <ReviewRow
                    label={t("advanced.financial.time.paidWorkingHours.label")}
                    value={formatHours(financial.time.paidWorkingHours)}
                />

                <ReviewRow
                    label={t("advanced.financial.time.unpaidOvertime.label")}
                    value={formatTimeAnswer(financial.time.unpaidOvertime)}
                />

                <ReviewRow
                    label={t("advanced.financial.time.commuting.label")}
                    value={formatTimeAnswer(financial.time.commuting)}
                />

                <ReviewRow
                    label={t("advanced.financial.time.homePreparation.label")}
                    value={formatTimeAnswer(financial.time.homePreparation)}
                />

                <ReviewRow
                    label={t("advanced.financial.time.trainingOutsideWork.label")}
                    value={formatTimeAnswer(financial.time.trainingOutsideWork)}
                />

                {financial.time.customTime.map((entry) => (
                    <ReviewRow
                        key={entry.id}
                        label={entry.name || t("advanced.financial.custom.entry")}
                        value={formatHours(entry.hours)}
                    />
                ))}

            </ReviewCard>


            {/* ================================== */}
            {/* CAREER */}
            {/* ================================== */}

            <ReviewCard
                title={t("advanced.career.title")}
                editLabel={t("advanced.review.edit")}
                onEdit={() => onEdit(1)}
            >

                <ReviewRow
                    label={t("advanced.career.questions.skillDevelopment.title")}
                    value={formatRating(career.skillDevelopment)}
                />

                <ReviewRow
                    label={t("advanced.career.questions.networking.title")}
                    value={formatRating(career.networking)}
                />

                <ReviewRow
                    label={t("advanced.career.questions.academicCredits.title")}
                    value={formatAcademicCredits(career.academicCredits)}
                />

                <ReviewRow
                    label={t("advanced.career.questions.curriculumRelevance.title")}
                    value={formatRating(career.curriculumRelevance)}
                />

            </ReviewCard>


            {/* ================================== */}
            {/* SATISFACTION */}
            {/* ================================== */}

            <ReviewCard
                title={t("advanced.satisfaction.title")}
                editLabel={t("advanced.review.edit")}
                onEdit={() => onEdit(2)}
            >

                <ReviewRow
                    label={t("advanced.satisfaction.questions.colleagues.title")}
                    value={formatRating(satisfaction.colleagues)}
                />

                <ReviewRow
                    label={t("advanced.satisfaction.questions.management.title")}
                    value={formatRating(satisfaction.management)}
                />

                <ReviewRow
                    label={t("advanced.satisfaction.questions.workLifeBalance.title")}
                    value={formatRating(satisfaction.workLifeBalance)}
                />

                <ReviewRow
                    label={t("advanced.satisfaction.questions.stressManageability.title")}
                    value={formatRating(satisfaction.stressManageability)}
                />

            </ReviewCard>


            {/* ================================== */}
            {/* ADDITIONAL FACTORS */}
            {/* ================================== */}

            <ReviewCard
                title={t("advanced.additionalFactors.title")}
                editLabel={t("advanced.review.edit")}
                onEdit={() => onEdit(3)}
            >

                {additionalFactors === null ? (

                    <AppText color="muted">
                        {t("advanced.additionalFactors.skipped")}
                    </AppText>

                ) : (

                    <>

                        <ReviewRow
                            label={t("advanced.additionalFactors.questions.paidHolidays.title")}
                            value={
                                additionalFactors.paidHolidays === null
                                    ? notProvided
                                    : additionalFactors.paidHolidays.value === "unknown"
                                        ? unknownLabel
                                        : "impact" in additionalFactors.paidHolidays
                                            ? `${additionalFactors.paidHolidays.value} days · ${formatImpact(additionalFactors.paidHolidays.impact)}`
                                            : notProvided
                            }
                        />


                        <ReviewRow
                            label={t("advanced.additionalFactors.questions.parentalLeave.title")}
                            value={formatFactorAnswer(
                                additionalFactors.parentalLeave,
                                (value) => t(`advanced.additionalFactors.options.${value}`)
                            )}
                        />


                        <ReviewRow
                            label={t("advanced.additionalFactors.questions.pensionContribution.title")}
                            value={formatFactorAnswer(
                                additionalFactors.pensionContribution,
                                (value) => t(`advanced.additionalFactors.options.${value}`)
                            )}
                        />


                        <ReviewRow
                            label={t("advanced.additionalFactors.questions.healthInsurance.title")}
                            value={formatFactorAnswer(
                                additionalFactors.healthInsurance,
                                (value) => t(`advanced.additionalFactors.options.${value}`)
                            )}
                        />


                        <ReviewRow
                            label={t("advanced.additionalFactors.questions.mealsAccommodation.title")}
                            value={formatFactorAnswer(
                                additionalFactors.mealsAccommodation,
                                (value) => t(`advanced.additionalFactors.options.${value}`)
                            )}
                        />


                        <ReviewRow
                            label={t("advanced.additionalFactors.questions.relocation.title")}
                            value={formatFactorAnswer(
                                additionalFactors.relocation,
                                (value) => t(`advanced.additionalFactors.options.${value}`)
                            )}
                        />


                        <ReviewRow
                            label={t("advanced.additionalFactors.questions.workingArrangement.title")}
                            value={formatFactorAnswer(
                                additionalFactors.workingArrangement,
                                (value) => t(`advanced.additionalFactors.options.${value}`)
                            )}
                        />


                        <ReviewRow
                            label={t("advanced.additionalFactors.questions.contractStability.title")}
                            value={formatFactorAnswer(
                                additionalFactors.contractStability,
                                (value) => t(`advanced.additionalFactors.options.${value}`)
                            )}
                        />


                        {additionalFactors.customFactors.map((factor) => (
                            <View
                                key={factor.id}
                                className="gap-1 py-1"
                            >

                                <ReviewRow
                                    label={factor.name}
                                    value={formatImpact(factor.impact)}
                                />

                                {!!factor.description.trim() && (
                                    <AppText
                                        variant="caption"
                                        color="muted"
                                    >
                                        {factor.description}
                                    </AppText>
                                )}

                            </View>
                        ))}

                    </>

                )}

            </ReviewCard>

        </View>
    );
}
