import {
    Controller,
    useFieldArray,
    useFormContext,
} from "react-hook-form";

import {
    Pressable,
    View,
} from "react-native";

import { FontAwesome6 } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import {
    AppText,
    TextField,
} from "@/components/ui";

import FormDivider from "../quick/FormDivider";
import FormSectionHeading from "../quick/FormSectionHeading";

import { useTheme } from "@/theme";

import type {
    AdvancedAdditionalFactorFormAnswer,
    AdvancedAdditionalFactorsFormValues,
    AdvancedAdditionalYesNoValue,
    AdvancedContractStability,
    AdvancedEvaluationFormValues,
    AdvancedFactorFormImpact,
    AdvancedFactorImpact,
    AdvancedPaidHolidaysFormAnswer,
    AdvancedPensionContributionFormAnswer,
    AdvancedRelocationAssistance,
} from "@/types/advancedEvaluation";


// ============================================
// DEFAULT VALUES
// ============================================

export function createEmptyAdvancedAdditionalFactorsFormValues():
    AdvancedAdditionalFactorsFormValues {

    return {
        paidHolidays: null,
        pensionContribution: null,
        healthInsurance: null,
        meals: null,
        accommodation: null,
        relocationAssistance: null,
        contractStability: null,
        customFactors: [],
    };
}


// ============================================
// TYPES
// ============================================

interface FactorOption<T extends string> {
    value: T;
    label: string;
}

interface ImpactOption {
    value: AdvancedFactorImpact;
    label: string;
}


// ============================================
// HELPERS
// ============================================

function isAnswered<T extends string>(
    answer: AdvancedAdditionalFactorFormAnswer<T>
): answer is {
    value: T;
    impact: AdvancedFactorFormImpact;
} {

    return typeof answer === "object" && answer !== null;
}


// ============================================
// IMPACT SELECTOR
// ============================================

function ImpactSelector({
    label,
    value,
    options,
    onChange,
}: {
    label: string;
    value: AdvancedFactorFormImpact;
    options: ImpactOption[];
    onChange: (value: AdvancedFactorImpact) => void;
}) {

    const { theme } = useTheme();

    return (
        <View className="gap-2">

            <AppText variant="caption" color="muted">
                {label}
            </AppText>

            <View className="flex-row flex-wrap gap-2">

                {options.map((option) => {

                    const selected = value === option.value;

                    return (
                        <Pressable
                            key={option.value}
                            onPress={() => onChange(option.value)}
                            accessibilityRole="radio"
                            accessibilityState={{ checked: selected }}
                            className="rounded-full border px-3 py-2"
                            style={{
                                borderColor: selected
                                    ? theme.primary
                                    : theme.border,
                                backgroundColor: selected
                                    ? theme.surfaceSecondary
                                    : "transparent",
                            }}
                        >
                            <AppText
                                variant="caption"
                                color={selected ? "primary" : "muted"}
                            >
                                {option.label}
                            </AppText>
                        </Pressable>
                    );
                })}

            </View>

        </View>
    );
}


// ============================================
// NOT RELEVANT CONTROL
// ============================================

function NotRelevantButton({
    selected,
    label,
    onPress,
}: {
    selected: boolean;
    label: string;
    onPress: () => void;
}) {

    const { theme } = useTheme();

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: selected }}
            className="flex-row items-center gap-2 self-start rounded-lg border px-3 py-2"
            style={{
                borderColor: selected
                    ? theme.primary
                    : theme.border,
                backgroundColor: selected
                    ? theme.surfaceSecondary
                    : "transparent",
            }}
        >
            <AppText
                variant="bodySmall"
                color={selected ? "primary" : "muted"}
            >
                {label}
            </AppText>
        </Pressable>
    );
}


// ============================================
// CHOICE FACTOR FIELD
// ============================================

function FactorChoiceField<T extends string>({
    title,
    helperText,
    value,
    options,
    notRelevantLabel,
    impactLabel,
    impactOptions,
    onChange,
}: {
    title: string;
    helperText?: string;
    value: AdvancedAdditionalFactorFormAnswer<T>;
    options: FactorOption<T>[];
    notRelevantLabel: string;
    impactLabel: string;
    impactOptions: ImpactOption[];
    onChange: (value: AdvancedAdditionalFactorFormAnswer<T>) => void;
}) {

    const { theme } = useTheme();

    const answered = isAnswered(value);
    const isExcluded = value === "excluded";

    return (
        <View className="gap-3">

            <View className="gap-1">

                <AppText variant="title">
                    {title}
                </AppText>

                {helperText && (
                    <AppText variant="bodySmall" color="muted">
                        {helperText}
                    </AppText>
                )}

            </View>


            {/* ANSWER OPTIONS */}

            <View className="flex-row flex-wrap gap-2">

                {options.map((option) => {

                    const selected =
                        answered && value.value === option.value;

                    return (
                        <Pressable
                            key={option.value}
                            onPress={() => {

                                if (selected) {
                                    onChange(null);
                                    return;
                                }

                                onChange({
                                    value: option.value,
                                    impact: answered
                                        ? value.impact
                                        : null,
                                });
                            }}
                            accessibilityRole="radio"
                            accessibilityState={{ checked: selected }}
                            className="rounded-lg border px-3 py-2"
                            style={{
                                borderColor: selected
                                    ? theme.primary
                                    : theme.border,
                                backgroundColor: selected
                                    ? theme.surfaceSecondary
                                    : "transparent",
                            }}
                        >
                            <AppText
                                variant="bodySmall"
                                color={selected ? "primary" : "muted"}
                            >
                                {option.label}
                            </AppText>
                        </Pressable>
                    );
                })}

            </View>


            {/* NOT RELEVANT */}

            <NotRelevantButton
                selected={isExcluded}
                label={notRelevantLabel}
                onPress={() =>
                    onChange(isExcluded ? null : "excluded")
                }
            />


            {/* IMPACT */}

            {answered && (
                <ImpactSelector
                    label={impactLabel}
                    value={value.impact}
                    options={impactOptions}
                    onChange={(impact) =>
                        onChange({
                            value: value.value,
                            impact,
                        })
                    }
                />
            )}

        </View>
    );
}


// ============================================
// NUMERIC FACTOR FIELD
// ============================================

function NumericFactorField({
    title,
    helperText,
    inputLabel,
    placeholder,
    value,
    notRelevantLabel,
    impactLabel,
    impactOptions,
    onChange,
}: {
    title: string;
    helperText?: string;
    inputLabel: string;
    placeholder: string;
    value: AdvancedAdditionalFactorFormAnswer<string>;
    notRelevantLabel: string;
    impactLabel: string;
    impactOptions: ImpactOption[];
    onChange: (
        value: AdvancedAdditionalFactorFormAnswer<string>
    ) => void;
}) {

    const answered = isAnswered(value);
    const isExcluded = value === "excluded";

    const inputValue = answered ? value.value : "";

    return (
        <View className="gap-3">

            <View className="gap-1">

                <AppText variant="title">
                    {title}
                </AppText>

                {helperText && (
                    <AppText variant="bodySmall" color="muted">
                        {helperText}
                    </AppText>
                )}

            </View>


            <TextField
                label={inputLabel}
                value={inputValue}
                onChangeText={(text) => {

                    if (!text.trim()) {
                        onChange(null);
                        return;
                    }

                    onChange({
                        value: text,
                        impact: answered ? value.impact : null,
                    });
                }}
                placeholder={placeholder}
                keyboardType="decimal-pad"
            />


            <NotRelevantButton
                selected={isExcluded}
                label={notRelevantLabel}
                onPress={() =>
                    onChange(isExcluded ? null : "excluded")
                }
            />


            {answered && (
                <ImpactSelector
                    label={impactLabel}
                    value={value.impact}
                    options={impactOptions}
                    onChange={(impact) =>
                        onChange({
                            value: value.value,
                            impact,
                        })
                    }
                />
            )}

        </View>
    );
}


// ============================================
// SECTION COMPONENT
// ============================================

export default function AdditionalFactorsSection() {

    const {
        control,
    } = useFormContext<AdvancedEvaluationFormValues>();

    const { t } = useTranslation("evaluation");

    const { theme } = useTheme();


    // ========================================
    // OPTIONS
    // ========================================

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


    // ========================================
    // CUSTOM FACTORS
    // ========================================

    const customFactors = useFieldArray({
        control,
        name: "additionalFactors.customFactors",
        keyName: "fieldKey",
    });


    // ========================================
    // LABELS
    // ========================================

    const notRelevantLabel =
        t("advanced.additionalFactors.notRelevant");

    const impactLabel =
        t("advanced.additionalFactors.impactLabel");


    // ========================================
    // RENDER
    // ========================================

    return (
        <View className="gap-5">

            <FormSectionHeading
                title={t("advanced.additionalFactors.title")}
                icon="star-outline"
            />

            <AppText color="muted">
                {t("advanced.additionalFactors.description")}
            </AppText>


            {/* ================================== */}
            {/* PAID HOLIDAYS */}
            {/* ================================== */}

            <Controller
                control={control}
                name="additionalFactors.paidHolidays"
                render={({ field }) => (
                    <NumericFactorField
                        title={t("advanced.additionalFactors.questions.paidHolidays.title")}
                        helperText={t("advanced.additionalFactors.questions.paidHolidays.helper")}
                        inputLabel={t("advanced.additionalFactors.questions.paidHolidays.label")}
                        placeholder={t("advanced.additionalFactors.questions.paidHolidays.placeholder")}
                        value={field.value as AdvancedPaidHolidaysFormAnswer}
                        notRelevantLabel={notRelevantLabel}
                        impactLabel={impactLabel}
                        impactOptions={impactOptions}
                        onChange={field.onChange}
                    />
                )}
            />


            <FormDivider />


            {/* ================================== */}
            {/* PENSION CONTRIBUTION */}
            {/* ================================== */}

            <Controller
                control={control}
                name="additionalFactors.pensionContribution"
                render={({ field }) => (
                    <NumericFactorField
                        title={t("advanced.additionalFactors.questions.pensionContribution.title")}
                        helperText={t("advanced.additionalFactors.questions.pensionContribution.helper")}
                        inputLabel={t("advanced.additionalFactors.questions.pensionContribution.label")}
                        placeholder={t("advanced.additionalFactors.questions.pensionContribution.placeholder")}
                        value={field.value as AdvancedPensionContributionFormAnswer}
                        notRelevantLabel={notRelevantLabel}
                        impactLabel={impactLabel}
                        impactOptions={impactOptions}
                        onChange={field.onChange}
                    />
                )}
            />


            <FormDivider />


            {/* ================================== */}
            {/* HEALTH INSURANCE */}
            {/* ================================== */}

            <Controller
                control={control}
                name="additionalFactors.healthInsurance"
                render={({ field }) => (
                    <FactorChoiceField
                        title={t("advanced.additionalFactors.questions.healthInsurance.title")}
                        helperText={t("advanced.additionalFactors.questions.healthInsurance.helper")}
                        value={field.value}
                        options={yesNoOptions}
                        notRelevantLabel={notRelevantLabel}
                        impactLabel={impactLabel}
                        impactOptions={impactOptions}
                        onChange={field.onChange}
                    />
                )}
            />


            <FormDivider />


            {/* ================================== */}
            {/* MEALS */}
            {/* ================================== */}

            <Controller
                control={control}
                name="additionalFactors.meals"
                render={({ field }) => (
                    <FactorChoiceField
                        title={t("advanced.additionalFactors.questions.meals.title")}
                        helperText={t("advanced.additionalFactors.questions.meals.helper")}
                        value={field.value}
                        options={yesNoOptions}
                        notRelevantLabel={notRelevantLabel}
                        impactLabel={impactLabel}
                        impactOptions={impactOptions}
                        onChange={field.onChange}
                    />
                )}
            />


            <FormDivider />


            {/* ================================== */}
            {/* ACCOMMODATION */}
            {/* ================================== */}

            <Controller
                control={control}
                name="additionalFactors.accommodation"
                render={({ field }) => (
                    <FactorChoiceField
                        title={t("advanced.additionalFactors.questions.accommodation.title")}
                        helperText={t("advanced.additionalFactors.questions.accommodation.helper")}
                        value={field.value}
                        options={yesNoOptions}
                        notRelevantLabel={notRelevantLabel}
                        impactLabel={impactLabel}
                        impactOptions={impactOptions}
                        onChange={field.onChange}
                    />
                )}
            />


            <FormDivider />


            {/* ================================== */}
            {/* RELOCATION ASSISTANCE */}
            {/* ================================== */}

            <Controller
                control={control}
                name="additionalFactors.relocationAssistance"
                render={({ field }) => (
                    <FactorChoiceField
                        title={t("advanced.additionalFactors.questions.relocationAssistance.title")}
                        helperText={t("advanced.additionalFactors.questions.relocationAssistance.helper")}
                        value={field.value}
                        options={relocationOptions}
                        notRelevantLabel={notRelevantLabel}
                        impactLabel={impactLabel}
                        impactOptions={impactOptions}
                        onChange={field.onChange}
                    />
                )}
            />


            <FormDivider />


            {/* ================================== */}
            {/* CONTRACT STABILITY */}
            {/* ================================== */}

            <Controller
                control={control}
                name="additionalFactors.contractStability"
                render={({ field }) => (
                    <FactorChoiceField
                        title={t("advanced.additionalFactors.questions.contractStability.title")}
                        helperText={t("advanced.additionalFactors.questions.contractStability.helper")}
                        value={field.value}
                        options={contractOptions}
                        notRelevantLabel={notRelevantLabel}
                        impactLabel={impactLabel}
                        impactOptions={impactOptions}
                        onChange={field.onChange}
                    />
                )}
            />


            <FormDivider />


            {/* ================================== */}
            {/* CUSTOM FACTORS */}
            {/* ================================== */}

            <View className="gap-4">

                <View className="gap-1">

                    <AppText variant="h2">
                        {t("advanced.additionalFactors.custom.title")}
                    </AppText>

                    <AppText variant="bodySmall" color="muted">
                        {t("advanced.additionalFactors.custom.helper")}
                    </AppText>

                </View>


                {customFactors.fields.map((factor, index) => (

                    <View
                        key={factor.fieldKey}
                        className="gap-3 rounded-xl border p-3"
                        style={{
                            borderColor: theme.border,
                            backgroundColor: theme.surface,
                        }}
                    >

                        <View className="flex-row items-center justify-between">

                            <AppText variant="label">
                                {t("advanced.additionalFactors.custom.factor")} {index + 1}
                            </AppText>

                            <Pressable
                                onPress={() => customFactors.remove(index)}
                                accessibilityRole="button"
                                className="flex-row items-center gap-1"
                            >
                                <FontAwesome6
                                    name="trash"
                                    size={13}
                                    color="#EF4444"
                                />

                                <AppText variant="caption" color="muted">
                                    {t("advanced.additionalFactors.custom.remove")}
                                </AppText>
                            </Pressable>

                        </View>


                        <Controller
                            control={control}
                            name={`additionalFactors.customFactors.${index}.name`}
                            render={({ field, fieldState }) => (
                                <TextField
                                    label={t("advanced.additionalFactors.custom.name")}
                                    value={field.value}
                                    onChangeText={field.onChange}
                                    onBlur={field.onBlur}
                                    placeholder={t("advanced.additionalFactors.custom.namePlaceholder")}
                                    error={
                                        fieldState.error
                                            ? t("advanced.additionalFactors.validation.required")
                                            : undefined
                                    }
                                />
                            )}
                        />


                        <Controller
                            control={control}
                            name={`additionalFactors.customFactors.${index}.description`}
                            render={({ field }) => (
                                <TextField
                                    label={t("advanced.additionalFactors.custom.description")}
                                    value={field.value}
                                    onChangeText={field.onChange}
                                    onBlur={field.onBlur}
                                    placeholder={t("advanced.additionalFactors.custom.descriptionPlaceholder")}
                                    multiline
                                />
                            )}
                        />


                        <Controller
                            control={control}
                            name={`additionalFactors.customFactors.${index}.impact`}
                            render={({ field }) => (
                                <ImpactSelector
                                    label={impactLabel}
                                    value={field.value}
                                    options={impactOptions}
                                    onChange={field.onChange}
                                />
                            )}
                        />

                    </View>

                ))}


                <Pressable
                    onPress={() => customFactors.append({
                        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
                        name: "",
                        impact: null,
                        description: "",
                    })}
                    accessibilityRole="button"
                    className="flex-row items-center gap-2 self-start py-2"
                >
                    <FontAwesome6
                        name="plus"
                        size={14}
                        color={theme.primary}
                    />

                    <AppText color="primary" variant="title">
                        {t("advanced.additionalFactors.custom.add")}
                    </AppText>
                </Pressable>

            </View>

        </View>
    );
}
