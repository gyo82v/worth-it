
import {
    Controller,
    useFormContext,
} from "react-hook-form";

import { View } from "react-native";
import { useTranslation } from "react-i18next";

import { AppText } from "@/components/ui";

import {FieldDivider} from "@/components/ui/dividers/basicDividers";
import EvaluationSectionHeading from "@/components/evaluation/shared/EvaluationSectionHeading";

import type {
    AdvancedAdditionalFactorsFormValues,
    AdvancedAdditionalYesNoValue,
    AdvancedContractStability,
    AdvancedEvaluationFormValues,
    AdvancedFactorFormImpact,
    AdvancedPaidHolidaysFormAnswer,
    AdvancedPensionContributionFormAnswer,
    AdvancedRelocationAssistance,
} from "@/types/advancedEvaluation";

import {
    BenefitYesNoField,
    ChoiceFactorField,
    ImpactSelector,
    type FactorOption,
} from "./AdditionalFactorFields";


import CustomFactorsSection from "./CustomFactorsSection"

// ============================================
// DEFAULT VALUES
// ============================================

export function createEmptyAdvancedAdditionalFactorsFormValues():
    AdvancedAdditionalFactorsFormValues {
    return {
        paidHolidays: {
            hasPaidHolidays: null,
            daysPerMonth: "",
        },
        pensionContribution: {
            hasPensionContribution: null,
            percentage: "",
        },
        healthInsurance: null,
        meals: null,
        accommodation: null,
        relocationAssistance: null,
        contractStability: null,
        customFactors: [],
    };
}

// ============================================
// COMPONENT
// ============================================

export default function AdditionalFactorsSection() {
    const { control } = useFormContext<AdvancedEvaluationFormValues>();
    const { t } = useTranslation("evaluation");

    // ----------------------------------------
    // OPTIONS
    // ----------------------------------------

    const yesNoOptions: FactorOption<AdvancedAdditionalYesNoValue>[] = [
        {
            value: "yes",
            label: t("advanced.additionalFactors.options.yes"),
        },
        {
            value: "no",
            label: t("advanced.additionalFactors.options.no"),
        },
    ];

    const relocationOptions: FactorOption<AdvancedRelocationAssistance>[] = [
        {
            value: "none",
            label: t("advanced.additionalFactors.options.no"),
        },
        {
            value: "temporary",
            label: t("advanced.additionalFactors.options.temporary"),
        },
        {
            value: "permanent",
            label: t("advanced.additionalFactors.options.permanent"),
        },
    ];

    const contractOptions: FactorOption<AdvancedContractStability>[] = [
        {
            value: "permanent",
            label: t("advanced.additionalFactors.options.permanent"),
        },
        {
            value: "fixedTerm",
            label: t("advanced.additionalFactors.options.fixedTerm"),
        },
        {
            value: "temporarySeasonal",
            label: t("advanced.additionalFactors.options.temporarySeasonal"),
        },
        {
            value: "selfEmployed",
            label: t("advanced.additionalFactors.options.selfEmployed"),
        },
    ];

    const impactLabel = t("advanced.additionalFactors.impactLabel");

    // ----------------------------------------
    // RENDER
    // ----------------------------------------

    return (
        <View className="gap-5">

            <EvaluationSectionHeading
                title={t("advanced.additionalFactors.title")}
                icon="star-outline"
            />

            <AppText color="muted">
                {t("advanced.additionalFactors.description")}
            </AppText>

            {/* PAID HOLIDAYS */}

            <Controller
                control={control}
                name="additionalFactors.paidHolidays"
                render={({ field }) => {
                    const value = field.value as AdvancedPaidHolidaysFormAnswer;

                    return (
                        <BenefitYesNoField
                            title={t("advanced.additionalFactors.questions.paidHolidays.title")}
                            helperText={t("advanced.additionalFactors.questions.paidHolidays.helper")}
                            answer={value.hasPaidHolidays}
                            detail={value.daysPerMonth}
                            detailLabel={t("advanced.additionalFactors.questions.paidHolidays.label")}
                            detailPlaceholder={t("advanced.additionalFactors.questions.paidHolidays.placeholder")}
                            onAnswerChange={(answer) =>
                                field.onChange({
                                    hasPaidHolidays: answer,
                                    daysPerMonth:
                                        answer === "yes"
                                            ? value.daysPerMonth
                                            : "",
                                })
                            }
                            onDetailChange={(daysPerMonth) =>
                                field.onChange({
                                    ...value,
                                    daysPerMonth,
                                })
                            }
                        />
                    );
                }}
            />

            <FieldDivider className="my-1" />

            {/* PENSION CONTRIBUTION */}

            <Controller
                control={control}
                name="additionalFactors.pensionContribution"
                render={({ field }) => {
                    const value = field.value as AdvancedPensionContributionFormAnswer;

                    return (
                        <BenefitYesNoField
                            title={t("advanced.additionalFactors.questions.pensionContribution.title")}
                            helperText={t("advanced.additionalFactors.questions.pensionContribution.helper")}
                            answer={value.hasPensionContribution}
                            detail={value.percentage}
                            detailLabel={t("advanced.additionalFactors.questions.pensionContribution.label")}
                            detailPlaceholder={t("advanced.additionalFactors.questions.pensionContribution.placeholder")}
                            onAnswerChange={(answer) =>
                                field.onChange({
                                    hasPensionContribution: answer,
                                    percentage:
                                        answer === "yes"
                                            ? value.percentage
                                            : "",
                                })
                            }
                            onDetailChange={(percentage) =>
                                field.onChange({
                                    ...value,
                                    percentage,
                                })
                            }
                        />
                    );
                }}
            />

            <FieldDivider />

            {/* HEALTH INSURANCE */}

            <Controller
                control={control}
                name="additionalFactors.healthInsurance"
                render={({ field }) => (
                    <ChoiceFactorField
                        title={t("advanced.additionalFactors.questions.healthInsurance.title")}
                        helperText={t("advanced.additionalFactors.questions.healthInsurance.helper")}
                        value={field.value}
                        options={yesNoOptions}
                        onChange={field.onChange}
                    />
                )}
            />

            <FieldDivider className="my-1" />

            {/* MEALS */}

            <Controller
                control={control}
                name="additionalFactors.meals"
                render={({ field }) => (
                    <ChoiceFactorField
                        title={t("advanced.additionalFactors.questions.meals.title")}
                        helperText={t("advanced.additionalFactors.questions.meals.helper")}
                        value={field.value}
                        options={yesNoOptions}
                        onChange={field.onChange}
                    />
                )}
            />

            <FieldDivider className="my-1" />

            {/* ACCOMMODATION */}

            <Controller
                control={control}
                name="additionalFactors.accommodation"
                render={({ field }) => (
                    <ChoiceFactorField
                        title={t("advanced.additionalFactors.questions.accommodation.title")}
                        helperText={t("advanced.additionalFactors.questions.accommodation.helper")}
                        value={field.value}
                        options={yesNoOptions}
                        onChange={field.onChange}
                    />
                )}
            />

            <FieldDivider className="my-1" />

            {/* RELOCATION ASSISTANCE */}

            <Controller
                control={control}
                name="additionalFactors.relocationAssistance"
                render={({ field }) => (
                    <ChoiceFactorField
                        title={t("advanced.additionalFactors.questions.relocationAssistance.title")}
                        helperText={t("advanced.additionalFactors.questions.relocationAssistance.helper")}
                        value={field.value}
                        options={relocationOptions}
                        onChange={field.onChange}
                    />
                )}
            />

            <FieldDivider className="my-1" />

            {/* CONTRACT STABILITY */}

            <Controller
                control={control}
                name="additionalFactors.contractStability"
                render={({ field }) => {
                    const current =
                        typeof field.value === "object" && field.value !== null
                            ? field.value
                            : null;

                    return (
                        <View className="gap-3">
                            <ChoiceFactorField
                                title={t("advanced.additionalFactors.questions.contractStability.title")}
                                helperText={t("advanced.additionalFactors.questions.contractStability.helper")}
                                value={current?.value ?? null}
                                options={contractOptions}
                                onChange={(value) =>
                                    field.onChange(
                                        value
                                            ? {
                                                value,
                                                impact: current?.impact ?? null,
                                            }
                                            : null
                                    )
                                }
                            />

                            {current && (
                                <ImpactSelector
                                  label={impactLabel}
                                  value={current.impact as AdvancedFactorFormImpact}
                                  requiredLabel={t(
    "advanced.common.fieldRequirement.required",
    { defaultValue: "Required" }
)}
                                  onChange={(impact) =>
                                    field.onChange({
                                      value: current.value,
                                      impact,
                                    })
                                  }
                                />
                            )}
                        </View>
                    );
                }}
            />

            <FieldDivider />

            {/* CUSTOM FACTORS */}

            <CustomFactorsSection />
        </View>
    );
}

