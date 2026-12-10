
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
    AdvancedAdditionalFactorAnswer,
    AdvancedAdditionalFactorsFormValues,
    AdvancedEvaluationFormValues,
    AdvancedFactorImpact,
    AdvancedPaidHolidaysFormAnswer,
} from "@/types/advancedEvaluation";


// ============================================
// DEFAULT VALUES
// ============================================

export function createEmptyAdvancedAdditionalFactorsFormValues():
    AdvancedAdditionalFactorsFormValues {

    return {
        paidHolidays: null,
        parentalLeave: null,
        pensionContribution: null,
        healthInsurance: null,
        mealsAccommodation: null,
        relocation: null,
        workingArrangement: null,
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


function hasImpact<T extends string>(
    answer: AdvancedAdditionalFactorAnswer<T>
): answer is { value: T; impact: AdvancedFactorImpact } {

    return answer !== null && "impact" in answer;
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
    value: AdvancedFactorImpact;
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
// FACTOR CHOICE FIELD
// ============================================

function FactorChoiceField<T extends string>({
    title,
    helperText,
    value,
    options,
    unknownLabel,
    impactLabel,
    impactOptions,
    onChange,
}: {
    title: string;
    helperText?: string;
    value: AdvancedAdditionalFactorAnswer<T>;
    options: FactorOption<T>[];
    unknownLabel: string;
    impactLabel: string;
    impactOptions: ImpactOption[];
    onChange: (value: AdvancedAdditionalFactorAnswer<T>) => void;
}) {

    const { theme } = useTheme();

    const answered = hasImpact(value);

    const isUnknown =
        value !== null && !answered;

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
                                        : "neutral",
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


                {/* UNKNOWN */}

                <Pressable
                    onPress={() =>
                        onChange(isUnknown ? null : { value: "unknown" })
                    }
                    accessibilityRole="radio"
                    accessibilityState={{ checked: isUnknown }}
                    className="rounded-lg border px-3 py-2"
                    style={{
                        borderColor: isUnknown
                            ? theme.primary
                            : theme.border,
                        backgroundColor: isUnknown
                            ? theme.surfaceSecondary
                            : "transparent",
                    }}
                >
                    <AppText
                        variant="bodySmall"
                        color={isUnknown ? "primary" : "muted"}
                    >
                        {unknownLabel}
                    </AppText>
                </Pressable>

            </View>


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
// SECTION COMPONENT
// ============================================

export default function AdditionalFactorsSection() {

    const {
        control,
        watch,
        setValue,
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
            value: "neutral",
            label: t("advanced.additionalFactors.impacts.neutral"),
        },
        {
            value: "negative",
            label: t("advanced.additionalFactors.impacts.negative"),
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
    // SECTION STATE
    // ========================================

    const additionalFactors = watch("additionalFactors");

    const isSkipped = additionalFactors === null;


    function skipSection() {
        setValue("additionalFactors", null, {
            shouldDirty: true,
            shouldValidate: true,
        });
    }


    function restoreSection() {
        setValue(
            "additionalFactors",
            createEmptyAdvancedAdditionalFactorsFormValues(),
            {
                shouldDirty: true,
                shouldValidate: true,
            }
        );
    }


    return (
        <View className="gap-5">

            {/* ================================== */}
            {/* SECTION HEADING */}
            {/* ================================== */}

            <FormSectionHeading
                title={t("advanced.additionalFactors.title")}
                icon="star-outline"
            />


            <AppText color="muted">
                {t("advanced.additionalFactors.description")}
            </AppText>


            {/* ================================== */}
            {/* SKIPPED SECTION */}
            {/* ================================== */}

            {isSkipped ? (

                <View className="gap-3 rounded-xl border p-4"
                    style={{ borderColor: theme.border }}
                >

                    <AppText color="muted">
                        {t("advanced.additionalFactors.skipped")}
                    </AppText>

                    <Pressable
                        onPress={restoreSection}
                        accessibilityRole="button"
                        className="flex-row items-center gap-2 self-start py-2"
                    >
                        <FontAwesome6
                            name="plus"
                            size={14}
                            color={theme.primary}
                        />

                        <AppText color="primary" variant="title">
                            {t("advanced.additionalFactors.include")}
                        </AppText>
                    </Pressable>

                </View>

            ) : (

                <>
                    {/* ================================== */}
                    {/* SKIP ENTIRE SECTION */}
                    {/* ================================== */}

                    <Pressable
                        onPress={skipSection}
                        accessibilityRole="button"
                        className="flex-row items-center gap-2 self-start rounded-lg border px-3 py-2"
                        style={{ borderColor: theme.border }}
                    >
                        <FontAwesome6
                            name="forward-step"
                            size={14}
                            color={theme.muted}
                        />

                        <AppText variant="caption" color="muted">
                            {t("advanced.additionalFactors.skip")}
                        </AppText>
                    </Pressable>


                    <FormDivider />


                    {/* ================================== */}
                    {/* PAID HOLIDAYS */}
                    {/* ================================== */}

                    
<Controller
    control={control}
    name="additionalFactors.paidHolidays"
    render={({ field }) => {

        const answer = field.value;

        const isAnswered =
            answer !== null && "impact" in answer;

        const isUnknown =
            answer?.value === "unknown";

        const inputValue =
            answer !== null && "impact" in answer
                ? answer.value
                : "";

        return (
            <View className="gap-3">

                <View className="gap-1">
                    <AppText variant="title">
                        {t("advanced.additionalFactors.questions.paidHolidays.title")}
                    </AppText>

                    <AppText variant="bodySmall" color="muted">
                        {t("advanced.additionalFactors.questions.paidHolidays.helper")}
                    </AppText>
                </View>


                <TextField
                    label={t("advanced.additionalFactors.questions.paidHolidays.label")}
                    value={inputValue}
                    onChangeText={(text) => {

                        if (!text.trim()) {
                            field.onChange(null);
                            return;
                        }

                        const currentAnswer = field.value;

                        const impact =
                            currentAnswer !== null && "impact" in currentAnswer
                                ? currentAnswer.impact
                                : "neutral";

                        field.onChange({
                            value: text,
                            impact,
                        });
                    }}
                    onBlur={field.onBlur}
                    placeholder={t("advanced.additionalFactors.questions.paidHolidays.placeholder")}
                    keyboardType="decimal-pad"
                />


                <Pressable
                    onPress={() =>
                        field.onChange(
                            isUnknown ? null : { value: "unknown" }
                        )
                    }
                    accessibilityRole="radio"
                    accessibilityState={{
                        checked: isUnknown,
                    }}
                    className="flex-row items-center gap-2 self-start rounded-lg border px-3 py-2"
                    style={{
                        borderColor: isUnknown
                            ? theme.primary
                            : theme.border,
                        backgroundColor: isUnknown
                            ? theme.surfaceSecondary
                            : "transparent",
                    }}
                >
                    <AppText
                        variant="bodySmall"
                        color={isUnknown ? "primary" : "muted"}
                    >
                        {t("advanced.additionalFactors.unknown")}
                    </AppText>
                </Pressable>


                {isAnswered && answer !== null && "impact" in answer && (
                    <ImpactSelector
                        label={t("advanced.additionalFactors.impactLabel")}
                        value={answer.impact}
                        options={impactOptions}
                        onChange={(impact) => {

                            const currentAnswer = field.value;

                            if (
                                currentAnswer !== null &&
                                "impact" in currentAnswer
                            ) {
                                field.onChange({
                                    value: currentAnswer.value,
                                    impact,
                                });
                            }
                        }}
                    />
                )}

            </View>
        );
    }}
/>


                    <FormDivider />


                    {/* ================================== */}
                    {/* PARENTAL LEAVE */}
                    {/* ================================== */}

                    <Controller
                        control={control}
                        name="additionalFactors.parentalLeave"
                        render={({ field }) => (
                            <FactorChoiceField
                                title={t("advanced.additionalFactors.questions.parentalLeave.title")}
                                helperText={t("advanced.additionalFactors.questions.parentalLeave.helper")}
                                value={field.value}
                                options={[
                                    {
                                        value: "yes",
                                        label: t("advanced.additionalFactors.options.yes"),
                                    },
                                    {
                                        value: "no",
                                        label: t("advanced.additionalFactors.options.no"),
                                    },
                                ]}
                                unknownLabel={t("advanced.additionalFactors.unknown")}
                                impactLabel={t("advanced.additionalFactors.impactLabel")}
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
                            <FactorChoiceField
                                title={t("advanced.additionalFactors.questions.pensionContribution.title")}
                                helperText={t("advanced.additionalFactors.questions.pensionContribution.helper")}
                                value={field.value}
                                options={[
                                    {
                                        value: "yes",
                                        label: t("advanced.additionalFactors.options.yes"),
                                    },
                                    {
                                        value: "no",
                                        label: t("advanced.additionalFactors.options.no"),
                                    },
                                ]}
                                unknownLabel={t("advanced.additionalFactors.unknown")}
                                impactLabel={t("advanced.additionalFactors.impactLabel")}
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
                                options={[
                                    {
                                        value: "yes",
                                        label: t("advanced.additionalFactors.options.yes"),
                                    },
                                    {
                                        value: "no",
                                        label: t("advanced.additionalFactors.options.no"),
                                    },
                                ]}
                                unknownLabel={t("advanced.additionalFactors.unknown")}
                                impactLabel={t("advanced.additionalFactors.impactLabel")}
                                impactOptions={impactOptions}
                                onChange={field.onChange}
                            />
                        )}
                    />


                    <FormDivider />


                    {/* ================================== */}
                    {/* MEALS / ACCOMMODATION */}
                    {/* ================================== */}

                    <Controller
                        control={control}
                        name="additionalFactors.mealsAccommodation"
                        render={({ field }) => (
                            <FactorChoiceField
                                title={t("advanced.additionalFactors.questions.mealsAccommodation.title")}
                                helperText={t("advanced.additionalFactors.questions.mealsAccommodation.helper")}
                                value={field.value}
                                options={[
                                    {
                                        value: "meals",
                                        label: t("advanced.additionalFactors.options.meals"),
                                    },
                                    {
                                        value: "accommodation",
                                        label: t("advanced.additionalFactors.options.accommodation"),
                                    },
                                    {
                                        value: "both",
                                        label: t("advanced.additionalFactors.options.both"),
                                    },
                                    {
                                        value: "neither",
                                        label: t("advanced.additionalFactors.options.neither"),
                                    },
                                ]}
                                unknownLabel={t("advanced.additionalFactors.unknown")}
                                impactLabel={t("advanced.additionalFactors.impactLabel")}
                                impactOptions={impactOptions}
                                onChange={field.onChange}
                            />
                        )}
                    />


                    <FormDivider />


                    {/* ================================== */}
                    {/* RELOCATION */}
                    {/* ================================== */}

                    <Controller
                        control={control}
                        name="additionalFactors.relocation"
                        render={({ field }) => (
                            <FactorChoiceField
                                title={t("advanced.additionalFactors.questions.relocation.title")}
                                helperText={t("advanced.additionalFactors.questions.relocation.helper")}
                                value={field.value}
                                options={[
                                    {
                                        value: "no",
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
                                ]}
                                unknownLabel={t("advanced.additionalFactors.unknown")}
                                impactLabel={t("advanced.additionalFactors.impactLabel")}
                                impactOptions={impactOptions}
                                onChange={field.onChange}
                            />
                        )}
                    />


                    <FormDivider />


                    {/* ================================== */}
                    {/* WORKING ARRANGEMENT */}
                    {/* ================================== */}

                    <Controller
                        control={control}
                        name="additionalFactors.workingArrangement"
                        render={({ field }) => (
                            <FactorChoiceField
                                title={t("advanced.additionalFactors.questions.workingArrangement.title")}
                                helperText={t("advanced.additionalFactors.questions.workingArrangement.helper")}
                                value={field.value}
                                options={[
                                    {
                                        value: "onSite",
                                        label: t("advanced.additionalFactors.options.onSite"),
                                    },
                                    {
                                        value: "hybrid",
                                        label: t("advanced.additionalFactors.options.hybrid"),
                                    },
                                    {
                                        value: "remote",
                                        label: t("advanced.additionalFactors.options.remote"),
                                    },
                                ]}
                                unknownLabel={t("advanced.additionalFactors.unknown")}
                                impactLabel={t("advanced.additionalFactors.impactLabel")}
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
                                options={[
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
                                ]}
                                unknownLabel={t("advanced.additionalFactors.unknown")}
                                impactLabel={t("advanced.additionalFactors.impactLabel")}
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
                                            label={t("advanced.additionalFactors.impactLabel")}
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
                                impact: "neutral",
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

                </>
            )}

        </View>
    );
}
