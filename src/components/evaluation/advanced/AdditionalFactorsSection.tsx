
import {
    Controller,
    useFormContext,
} from "react-hook-form";

import { View } from "react-native";
import { useTranslation } from "react-i18next";

import { AppText } from "@/components/ui";

import FormDivider from "../quick/FormDivider";
import FormSectionHeading from "../quick/FormSectionHeading";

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
    type ImpactOption,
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

    const impactOptions: ImpactOption[] = [
        {
            value: "positive",
            label: t("advanced.additionalFactors.impacts.positive"),
        },
        {
            value: "negative",
            label: t("advanced.additionalFactors.impacts.negative"),
        },
    ];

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
            <FormSectionHeading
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

            <FormDivider />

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

            <FormDivider />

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

            <FormDivider />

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

            <FormDivider />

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

            <FormDivider />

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

            <FormDivider />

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
                                    options={impactOptions}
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

            <FormDivider />

            {/* CUSTOM FACTORS */}

            <CustomFactorsSection />
        </View>
    );
}

