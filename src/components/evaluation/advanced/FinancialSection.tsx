
import {
    Controller,
    useFieldArray,
    useFormContext,
} from "react-hook-form";

import {
    FontAwesome6,
} from "@expo/vector-icons";

import {
    Pressable,
    View,
} from "react-native";

import { useTranslation } from "react-i18next";

import {
    AppText,
    TextField,
} from "@/components/ui";

import FormSectionHeading from "../quick/FormSectionHeading";

import { useTheme } from "@/theme";

import type {
    AdvancedEvaluationPeriod,
    AdvancedEvaluationFormValues,
} from "@/types/advancedEvaluation";


// ============================================
// CONSTANTS
// ============================================

const PERIODS: AdvancedEvaluationPeriod[] = [
    "week",
    "month",
    "year",
];


type RequiredNumberFieldName =
    | "financial.income.baseSalaryAfterTax"
    | "financial.time.paidWorkingHours";


type OptionalNumericFieldName =
    | "financial.income.bonuses"
    | "financial.income.tipsAndCommissions"
    | "financial.expenses.transport"
    | "financial.expenses.meals"
    | "financial.expenses.uniformAndEquipment"
    | "financial.expenses.trainingAndCertifications"
    | "financial.time.unpaidOvertime"
    | "financial.time.commuting"
    | "financial.time.homePreparation"
    | "financial.time.trainingOutsideWork";


// ============================================
// HELPERS
// ============================================

function createEntryId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}


function SectionDivider() {
    const { theme } = useTheme();

    return (
        <View
            className="h-px"
            style={{ backgroundColor: theme.border }}
        />
    );
}


function AnswerStateOption({
    label,
    selected,
    onPress,
}: {
    label: string;
    selected: boolean;
    onPress: () => void;
}) {
    const { theme } = useTheme();

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            className="rounded-full border px-3 py-2"
            style={{
                borderColor: selected ? theme.primary : theme.border,
                backgroundColor: selected
                    ? theme.surfaceSecondary
                    : theme.surface,
            }}
        >
            <AppText
                variant="caption"
                color={selected ? "primary" : "muted"}
            >
                {label}
            </AppText>
        </Pressable>
    );
}


function AddEntryButton({
    label,
    onPress,
}: {
    label: string;
    onPress: () => void;
}) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            className="flex-row items-center gap-2 self-start py-2"
        >
            <FontAwesome6
                name="plus"
                size={14}
                color="#60A5FA"
            />

            <AppText variant="label" color="primary">
                {label}
            </AppText>
        </Pressable>
    );
}


function RemoveEntryButton({
    label,
    onPress,
}: {
    label: string;
    onPress: () => void;
}) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            className="flex-row items-center gap-1"
        >
            <FontAwesome6
                name="trash"
                size={13}
                color="#EF4444"
            />

            <AppText variant="caption" color="muted">
                {label}
            </AppText>
        </Pressable>
    );
}


// ============================================
// REQUIRED NUMBER FIELD
// ============================================

function RequiredNumberField({
    name,
    label,
    placeholder,
    helperText,
}: {
    name: RequiredNumberFieldName;
    label: string;
    placeholder: string;
    helperText?: string;
}) {
    const { control } =
        useFormContext<AdvancedEvaluationFormValues>();

    const { t } = useTranslation("evaluation");

    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) => (
                <TextField
                    label={label}
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                    placeholder={placeholder}
                    keyboardType="decimal-pad"
                    helperText={helperText}
                    error={
                        fieldState.error
                            ? t("advanced.financial.validation.invalidAmount")
                            : undefined
                    }
                />
            )}
        />
    );
}


// ============================================
// OPTIONAL NUMERIC FIELD
// ============================================

function OptionalNumericField({
    name,
    label,
    placeholder,
    helperText,
}: {
    name: OptionalNumericFieldName;
    label: string;
    placeholder: string;
    helperText?: string;
}) {
    const { control } =
        useFormContext<AdvancedEvaluationFormValues>();

    const { t } = useTranslation("evaluation");

    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) => {

                const isNotApplicable =
                    field.value === "notApplicable";

                const isUnknown =
                    field.value === "unknown";

                const inputValue =
                    isNotApplicable || isUnknown
                        ? ""
                        : field.value;

                return (
                    <View className="gap-2">

                        <TextField
                            label={label}
                            value={inputValue}
                            onChangeText={field.onChange}
                            onBlur={field.onBlur}
                            placeholder={placeholder}
                            keyboardType="decimal-pad"
                            helperText={helperText}
                            error={
                                fieldState.error
                                    ? t("advanced.financial.validation.invalidAmount")
                                    : undefined
                            }
                        />

                        <View className="flex-row flex-wrap gap-2">

                            <AnswerStateOption
                                label={t("advanced.financial.answerStates.notApplicable")}
                                selected={isNotApplicable}
                                onPress={() =>
                                    field.onChange(
                                        isNotApplicable ? "" : "notApplicable"
                                    )
                                }
                            />

                            <AnswerStateOption
                                label={t("advanced.financial.answerStates.unknown")}
                                selected={isUnknown}
                                onPress={() =>
                                    field.onChange(
                                        isUnknown ? "" : "unknown"
                                    )
                                }
                            />

                        </View>

                    </View>
                );
            }}
        />
    );
}


// ============================================
// COMPONENT
// ============================================

interface FinancialSectionProps {
    currency: string;
}


export default function FinancialSection({
    currency,
}: FinancialSectionProps) {

    const { control } =
        useFormContext<AdvancedEvaluationFormValues>();

    const { t } = useTranslation("evaluation");

    const { theme } = useTheme();


    // ========================================
    // CUSTOM FIELD ARRAYS
    // ========================================

    const customIncome = useFieldArray({
        control,
        name: "financial.income.customIncome",
        keyName: "fieldKey",
    });

    const customExpenses = useFieldArray({
        control,
        name: "financial.expenses.customExpenses",
        keyName: "fieldKey",
    });

    const customTime = useFieldArray({
        control,
        name: "financial.time.customTime",
        keyName: "fieldKey",
    });


    return (
        <View className="gap-5">

            {/* ================================== */}
            {/* SECTION HEADING */}
            {/* ================================== */}

            <FormSectionHeading
                title={t("advanced.financial.title")}
                icon="wallet-outline"
                rightContent={
                    <AppText variant="caption" color="primary">
                        {currency}
                    </AppText>
                }
            />


            {/* ================================== */}
            {/* EVALUATION PERIOD */}
            {/* ================================== */}

            <View className="gap-2">

                <AppText variant="label">
                    {t("advanced.financial.period.label")}
                </AppText>

                <Controller
                    control={control}
                    name="financial.period"
                    render={({ field }) => (

                        <View className="flex-row gap-2">

                            {PERIODS.map((period) => {

                                const selected = field.value === period;

                                return (
                                    <Pressable
                                        key={period}
                                        onPress={() => field.onChange(period)}
                                        accessibilityRole="button"
                                        accessibilityState={{ selected }}
                                        className="min-h-11 flex-1 items-center justify-center rounded-lg border"
                                        style={{
                                            borderWidth: 1.5,
                                            borderColor: selected
                                                ? theme.primary
                                                : theme.border,
                                            backgroundColor: selected
                                                ? theme.surfaceSecondary
                                                : theme.surface,
                                        }}
                                    >
                                        <AppText
                                            variant="label"
                                            color={selected ? "primary" : "muted"}
                                        >
                                            {t(`advanced.financial.period.${period}`)}
                                        </AppText>
                                    </Pressable>
                                );
                            })}

                        </View>
                    )}
                />

                <AppText variant="caption" color="muted">
                    {t("advanced.financial.period.helper")}
                </AppText>

            </View>


            <SectionDivider />


            {/* ================================== */}
            {/* INCOME */}
            {/* ================================== */}

            <View className="gap-4">

                <AppText variant="h2">
                    {t("advanced.financial.income.title")}
                </AppText>


                <RequiredNumberField
                    name="financial.income.baseSalaryAfterTax"
                    label={t("advanced.financial.income.baseSalary.label")}
                    placeholder={t("advanced.financial.income.baseSalary.placeholder")}
                    helperText={t("advanced.financial.income.baseSalary.helper")}
                />


                <OptionalNumericField
                    name="financial.income.bonuses"
                    label={t("advanced.financial.income.bonuses.label")}
                    placeholder={t("advanced.financial.income.bonuses.placeholder")}
                    helperText={t("advanced.financial.income.bonuses.helper")}
                />


                <OptionalNumericField
                    name="financial.income.tipsAndCommissions"
                    label={t("advanced.financial.income.tipsAndCommissions.label")}
                    placeholder={t("advanced.financial.income.tipsAndCommissions.placeholder")}
                    helperText={t("advanced.financial.income.tipsAndCommissions.helper")}
                />


                {/* CUSTOM INCOME */}

                {customIncome.fields.map((entry, index) => (

                    <View
                        key={entry.fieldKey}
                        className="gap-3 rounded-xl border p-3"
                        style={{
                            borderColor: theme.border,
                            backgroundColor: theme.surface,
                        }}
                    >
                        <View className="flex-row items-center justify-between">

                            <AppText variant="label">
                                {t("advanced.financial.custom.entry")} {index + 1}
                            </AppText>

                            <RemoveEntryButton
                                label={t("advanced.financial.custom.remove")}
                                onPress={() => customIncome.remove(index)}
                            />

                        </View>


                        <Controller
                            control={control}
                            name={`financial.income.customIncome.${index}.name` as const}
                            render={({ field, fieldState }) => (
                                <TextField
                                    label={t("advanced.financial.custom.name")}
                                    value={field.value}
                                    onChangeText={field.onChange}
                                    onBlur={field.onBlur}
                                    placeholder={t("advanced.financial.custom.namePlaceholder")}
                                    error={
                                        fieldState.error
                                            ? t("advanced.financial.validation.required")
                                            : undefined
                                    }
                                />
                            )}
                        />


                        <Controller
                            control={control}
                            name={`financial.income.customIncome.${index}.amount` as const}
                            render={({ field, fieldState }) => (
                                <TextField
                                    label={t("advanced.financial.custom.amount")}
                                    value={field.value}
                                    onChangeText={field.onChange}
                                    onBlur={field.onBlur}
                                    placeholder={t("advanced.financial.custom.amountPlaceholder")}
                                    keyboardType="decimal-pad"
                                    error={
                                        fieldState.error
                                            ? t("advanced.financial.validation.invalidAmount")
                                            : undefined
                                    }
                                />
                            )}
                        />

                    </View>

                ))}


                <AddEntryButton
                    label={t("advanced.financial.custom.addIncome")}
                    onPress={() => customIncome.append({
                        id: createEntryId(),
                        name: "",
                        amount: "",
                    })}
                />

            </View>


            <SectionDivider />


            {/* ================================== */}
            {/* EXPENSES */}
            {/* ================================== */}

            <View className="gap-4">

                <AppText variant="h2">
                    {t("advanced.financial.expenses.title")}
                </AppText>


                <OptionalNumericField
                    name="financial.expenses.transport"
                    label={t("advanced.financial.expenses.transport.label")}
                    placeholder={t("advanced.financial.expenses.transport.placeholder")}
                />


                <OptionalNumericField
                    name="financial.expenses.meals"
                    label={t("advanced.financial.expenses.meals.label")}
                    placeholder={t("advanced.financial.expenses.meals.placeholder")}
                />


                <OptionalNumericField
                    name="financial.expenses.uniformAndEquipment"
                    label={t("advanced.financial.expenses.uniformAndEquipment.label")}
                    placeholder={t("advanced.financial.expenses.uniformAndEquipment.placeholder")}
                />


                <OptionalNumericField
                    name="financial.expenses.trainingAndCertifications"
                    label={t("advanced.financial.expenses.trainingAndCertifications.label")}
                    placeholder={t("advanced.financial.expenses.trainingAndCertifications.placeholder")}
                />


                {/* CUSTOM EXPENSES */}

                {customExpenses.fields.map((entry, index) => (

                    <View
                        key={entry.fieldKey}
                        className="gap-3 rounded-xl border p-3"
                        style={{
                            borderColor: theme.border,
                            backgroundColor: theme.surface,
                        }}
                    >
                        <View className="flex-row items-center justify-between">

                            <AppText variant="label">
                                {t("advanced.financial.custom.entry")} {index + 1}
                            </AppText>

                            <RemoveEntryButton
                                label={t("advanced.financial.custom.remove")}
                                onPress={() => customExpenses.remove(index)}
                            />

                        </View>


                        <Controller
                            control={control}
                            name={`financial.expenses.customExpenses.${index}.name` as const}
                            render={({ field, fieldState }) => (
                                <TextField
                                    label={t("advanced.financial.custom.name")}
                                    value={field.value}
                                    onChangeText={field.onChange}
                                    onBlur={field.onBlur}
                                    placeholder={t("advanced.financial.custom.namePlaceholder")}
                                    error={
                                        fieldState.error
                                            ? t("advanced.financial.validation.required")
                                            : undefined
                                    }
                                />
                            )}
                        />


                        <Controller
                            control={control}
                            name={`financial.expenses.customExpenses.${index}.amount` as const}
                            render={({ field, fieldState }) => (
                                <TextField
                                    label={t("advanced.financial.custom.amount")}
                                    value={field.value}
                                    onChangeText={field.onChange}
                                    onBlur={field.onBlur}
                                    placeholder={t("advanced.financial.custom.amountPlaceholder")}
                                    keyboardType="decimal-pad"
                                    error={
                                        fieldState.error
                                            ? t("advanced.financial.validation.invalidAmount")
                                            : undefined
                                    }
                                />
                            )}
                        />

                    </View>

                ))}


                <AddEntryButton
                    label={t("advanced.financial.custom.addExpense")}
                    onPress={() => customExpenses.append({
                        id: createEntryId(),
                        name: "",
                        amount: "",
                    })}
                />

            </View>


            <SectionDivider />


            {/* ================================== */}
            {/* TIME */}
            {/* ================================== */}

            <View className="gap-4">

                <AppText variant="h2">
                    {t("advanced.financial.time.title")}
                </AppText>


                <RequiredNumberField
                    name="financial.time.paidWorkingHours"
                    label={t("advanced.financial.time.paidWorkingHours.label")}
                    placeholder={t("advanced.financial.time.paidWorkingHours.placeholder")}
                    helperText={t("advanced.financial.time.paidWorkingHours.helper")}
                />


                <OptionalNumericField
                    name="financial.time.unpaidOvertime"
                    label={t("advanced.financial.time.unpaidOvertime.label")}
                    placeholder={t("advanced.financial.time.unpaidOvertime.placeholder")}
                />


                <OptionalNumericField
                    name="financial.time.commuting"
                    label={t("advanced.financial.time.commuting.label")}
                    placeholder={t("advanced.financial.time.commuting.placeholder")}
                />


                <OptionalNumericField
                    name="financial.time.homePreparation"
                    label={t("advanced.financial.time.homePreparation.label")}
                    placeholder={t("advanced.financial.time.homePreparation.placeholder")}
                    helperText={t("advanced.financial.time.homePreparation.helper")}
                />


                <OptionalNumericField
                    name="financial.time.trainingOutsideWork"
                    label={t("advanced.financial.time.trainingOutsideWork.label")}
                    placeholder={t("advanced.financial.time.trainingOutsideWork.placeholder")}
                    helperText={t("advanced.financial.time.trainingOutsideWork.helper")}
                />


                {/* CUSTOM TIME */}

                {customTime.fields.map((entry, index) => (

                    <View
                        key={entry.fieldKey}
                        className="gap-3 rounded-xl border p-3"
                        style={{
                            borderColor: theme.border,
                            backgroundColor: theme.surface,
                        }}
                    >
                        <View className="flex-row items-center justify-between">

                            <AppText variant="label">
                                {t("advanced.financial.custom.entry")} {index + 1}
                            </AppText>

                            <RemoveEntryButton
                                label={t("advanced.financial.custom.remove")}
                                onPress={() => customTime.remove(index)}
                            />

                        </View>


                        <Controller
                            control={control}
                            name={`financial.time.customTime.${index}.name` as const}
                            render={({ field, fieldState }) => (
                                <TextField
                                    label={t("advanced.financial.custom.name")}
                                    value={field.value}
                                    onChangeText={field.onChange}
                                    onBlur={field.onBlur}
                                    placeholder={t("advanced.financial.custom.namePlaceholder")}
                                    error={
                                        fieldState.error
                                            ? t("advanced.financial.validation.required")
                                            : undefined
                                    }
                                />
                            )}
                        />


                        <Controller
                            control={control}
                            name={`financial.time.customTime.${index}.hours` as const}
                            render={({ field, fieldState }) => (
                                <TextField
                                    label={t("advanced.financial.custom.hours")}
                                    value={field.value}
                                    onChangeText={field.onChange}
                                    onBlur={field.onBlur}
                                    placeholder={t("advanced.financial.custom.hoursPlaceholder")}
                                    keyboardType="decimal-pad"
                                    error={
                                        fieldState.error
                                            ? t("advanced.financial.validation.invalidAmount")
                                            : undefined
                                    }
                                />
                            )}
                        />

                    </View>

                ))}


                <AddEntryButton
                    label={t("advanced.financial.custom.addTime")}
                    onPress={() => customTime.append({
                        id: createEntryId(),
                        name: "",
                        hours: "",
                    })}
                />

            </View>

        </View>
    );
}
