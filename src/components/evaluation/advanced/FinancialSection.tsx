import {
    Controller,
    useFieldArray,
    useFormContext,
} from "react-hook-form";

import {
    Pressable,
    View,
} from "react-native";

import { useTranslation } from "react-i18next";

import {
    AppText,
    TextField,
} from "@/components/ui";


import { useTheme } from "@/theme";
import CustomEntrySection from "./CustomEntrySection";

import type {
    AdvancedEvaluationPeriod,
    AdvancedEvaluationFormValues,
} from "@/types/advancedEvaluation";

import FieldRequirement from "@/components/evaluation/shared/FieldRequirement";
import EvaluationSectionHeading from "@/components/evaluation/shared/EvaluationSectionHeading";
import EvaluationSubsectionHeading from "@/components/evaluation/shared/EvaluationSubsectionHeading";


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

function FieldDivider() {
    const { theme } = useTheme();

    return (
        <View
            className="h-px my-1"
            style={{ backgroundColor: theme.divider }}
        />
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
                    labelAccessory={
                     <FieldRequirement
                       type="required"
                       label={t("advanced.financial.fieldRequirement.required", {
                       defaultValue: "Required",
                       })}
                      />
                    }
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
            render={({ field, fieldState }) => (
                <TextField
                    label={label}
                    labelAccessory={
                      <FieldRequirement
                        type="optional"
                        label={t("advanced.financial.fieldRequirement.optional", {
                        defaultValue: "Optional",
                        })}
                      />
                    }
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

            <EvaluationSectionHeading
              title={t("advanced.financial.title")}
              icon="wallet-outline"
              rightContent={<AppText variant="caption" color="primary">{currency}</AppText>}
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

                <EvaluationSubsectionHeading
                  title={t("advanced.financial.income.title")}
                  icon="cash-multiple"
                />


               <View className="gap-3">

    <RequiredNumberField
        name="financial.income.baseSalaryAfterTax"
        label={t("advanced.financial.income.baseSalary.label")}
        placeholder={t("advanced.financial.income.baseSalary.placeholder")}
        helperText={t("advanced.financial.income.baseSalary.helper")}
    />

    <FieldDivider />

    <OptionalNumericField
        name="financial.income.bonuses"
        label={t("advanced.financial.income.bonuses.label")}
        placeholder={t("advanced.financial.income.bonuses.placeholder")}
        helperText={t("advanced.financial.income.bonuses.helper")}
    />

    <FieldDivider />

    <OptionalNumericField
        name="financial.income.tipsAndCommissions"
        label={t("advanced.financial.income.tipsAndCommissions.label")}
        placeholder={t("advanced.financial.income.tipsAndCommissions.placeholder")}
    />

</View>



{/* CUSTOM INCOME */}

<CustomEntrySection
    entries={customIncome.fields.map((entry) => ({
        id: entry.id,
        name: entry.name,
        value: entry.amount,
    }))}
    addLabel={t("advanced.financial.custom.addIncome")}
    saveLabel={t("advanced.financial.custom.save", { defaultValue: "Save" })}
    cancelLabel={t("advanced.financial.custom.cancel", { defaultValue: "Cancel" })}
    editLabel={t("advanced.financial.custom.edit", { defaultValue: "Edit" })}
    removeLabel={t("advanced.financial.custom.remove")}
    nameLabel={t("advanced.financial.custom.name")}
    namePlaceholder={t("advanced.financial.custom.namePlaceholder")}
    valueLabel={t("advanced.financial.custom.amount")}
    valuePlaceholder={t("advanced.financial.custom.amountPlaceholder")}
    valueSuffix={currency}
    requiredError={t("advanced.financial.validation.required")}
    invalidAmountError={t("advanced.financial.validation.invalidAmount")}
    requiredLabel={t(
    "advanced.financial.fieldRequirement.required",
    { defaultValue: "Required" }
)}
    onAdd={({ name, value }) =>
        customIncome.append({
            id: createEntryId(),
            name,
            amount: value,
        })
    }
    onUpdate={(id, updatedEntry) => {
        const index = customIncome.fields.findIndex(
            (entry) => entry.id === id
        );

        if (index !== -1) {
            customIncome.update(index, {
                id,
                name: updatedEntry.name,
                amount: updatedEntry.value,
            });
        }
    }}
    onRemove={(id) => {
        const index = customIncome.fields.findIndex(
            (entry) => entry.id === id
        );

        if (index !== -1) {
            customIncome.remove(index);
        }
    }}
/>



               

            </View>


            <SectionDivider />


            {/* ================================== */}
            {/* EXPENSES */}
            {/* ================================== */}

            <View className="gap-4">

                <EvaluationSubsectionHeading
                  title={t("advanced.financial.time.title")}
                  icon="clock-outline"
                />


               <View className="gap-3">

    <OptionalNumericField
        name="financial.expenses.transport"
        label={t("advanced.financial.expenses.transport.label")}
        placeholder={t("advanced.financial.expenses.transport.placeholder")}
    />

    <FieldDivider />

    <OptionalNumericField
        name="financial.expenses.meals"
        label={t("advanced.financial.expenses.meals.label")}
        placeholder={t("advanced.financial.expenses.meals.placeholder")}
    />

    <FieldDivider />

    <OptionalNumericField
        name="financial.expenses.uniformAndEquipment"
        label={t("advanced.financial.expenses.uniformAndEquipment.label")}
        placeholder={t("advanced.financial.expenses.uniformAndEquipment.placeholder")}
    />

    <FieldDivider />

    <OptionalNumericField
        name="financial.expenses.trainingAndCertifications"
        label={t("advanced.financial.expenses.trainingAndCertifications.label")}
        placeholder={t("advanced.financial.expenses.trainingAndCertifications.placeholder")}
    />

</View>


                
{/* CUSTOM EXPENSES */}

<CustomEntrySection
    entries={customExpenses.fields.map((entry) => ({
        id: entry.id,
        name: entry.name,
        value: entry.amount,
    }))}
    addLabel={t("advanced.financial.custom.addExpense")}
    requiredLabel={t(
    "advanced.financial.fieldRequirement.required",
    { defaultValue: "Required" }
)}
    saveLabel={t("advanced.financial.custom.save", { defaultValue: "Save" })}
    cancelLabel={t("advanced.financial.custom.cancel", { defaultValue: "Cancel" })}
    editLabel={t("advanced.financial.custom.edit", { defaultValue: "Edit" })}
    removeLabel={t("advanced.financial.custom.remove")}
    nameLabel={t("advanced.financial.custom.name")}
    namePlaceholder={t("advanced.financial.custom.namePlaceholder")}
    valueLabel={t("advanced.financial.custom.amount")}
    valuePlaceholder={t("advanced.financial.custom.amountPlaceholder")}
    valueSuffix={currency}
    requiredError={t("advanced.financial.validation.required")}
    invalidAmountError={t("advanced.financial.validation.invalidAmount")}
    onAdd={({ name, value }) =>
        customExpenses.append({
            id: createEntryId(),
            name,
            amount: value,
        })
    }
    onUpdate={(id, updatedEntry) => {
        const index = customExpenses.fields.findIndex(
            (entry) => entry.id === id
        );

        if (index !== -1) {
            customExpenses.update(index, {
                id,
                name: updatedEntry.name,
                amount: updatedEntry.value,
            });
        }
    }}
    onRemove={(id) => {
        const index = customExpenses.fields.findIndex(
            (entry) => entry.id === id
        );

        if (index !== -1) {
            customExpenses.remove(index);
        }
    }}
/>


            </View>


            <SectionDivider />


            {/* ================================== */}
            {/* TIME */}
            {/* ================================== */}

            <View className="gap-4">

                <EvaluationSubsectionHeading
                  title={t("advanced.financial.time.title")}
                  icon="clock-outline"
                />


                <View className="gap-3">

    <RequiredNumberField
        name="financial.time.paidWorkingHours"
        label={t("advanced.financial.time.paidWorkingHours.label")}
        placeholder={t("advanced.financial.time.paidWorkingHours.placeholder")}
        helperText={t("advanced.financial.time.paidWorkingHours.helper")}
    />

    <FieldDivider />

    <OptionalNumericField
        name="financial.time.unpaidOvertime"
        label={t("advanced.financial.time.unpaidOvertime.label")}
        placeholder={t("advanced.financial.time.unpaidOvertime.placeholder")}
    />

    <FieldDivider />

    <OptionalNumericField
        name="financial.time.commuting"
        label={t("advanced.financial.time.commuting.label")}
        placeholder={t("advanced.financial.time.commuting.placeholder")}
    />

    <FieldDivider />

    <OptionalNumericField
        name="financial.time.homePreparation"
        label={t("advanced.financial.time.homePreparation.label")}
        placeholder={t("advanced.financial.time.homePreparation.placeholder")}
        helperText={t("advanced.financial.time.homePreparation.helper")}
    />

    <FieldDivider />

    <OptionalNumericField
        name="financial.time.trainingOutsideWork"
        label={t("advanced.financial.time.trainingOutsideWork.label")}
        placeholder={t("advanced.financial.time.trainingOutsideWork.placeholder")}
        helperText={t("advanced.financial.time.trainingOutsideWork.helper")}
    />

</View>


               
{/* CUSTOM TIME */}

<CustomEntrySection
    entries={customTime.fields.map((entry) => ({
        id: entry.id,
        name: entry.name,
        value: entry.hours,
    }))}
    addLabel={t("advanced.financial.custom.addTime")}
    requiredLabel={t(
    "advanced.financial.fieldRequirement.required",
    { defaultValue: "Required" }
)}
    saveLabel={t("advanced.financial.custom.save", { defaultValue: "Save" })}
    cancelLabel={t("advanced.financial.custom.cancel", { defaultValue: "Cancel" })}
    editLabel={t("advanced.financial.custom.edit", { defaultValue: "Edit" })}
    removeLabel={t("advanced.financial.custom.remove")}
    nameLabel={t("advanced.financial.custom.name")}
    namePlaceholder={t("advanced.financial.custom.namePlaceholder")}
    valueLabel={t("advanced.financial.custom.hours")}
    valuePlaceholder={t("advanced.financial.custom.hoursPlaceholder")}
    valueSuffix="h"
    requiredError={t("advanced.financial.validation.required")}
    invalidAmountError={t("advanced.financial.validation.invalidAmount")}
    onAdd={({ name, value }) =>
        customTime.append({
            id: createEntryId(),
            name,
            hours: value,
        })
    }
    onUpdate={(id, updatedEntry) => {
        const index = customTime.fields.findIndex(
            (entry) => entry.id === id
        );

        if (index !== -1) {
            customTime.update(index, {
                id,
                name: updatedEntry.name,
                hours: updatedEntry.value,
            });
        }
    }}
    onRemove={(id) => {
        const index = customTime.fields.findIndex(
            (entry) => entry.id === id
        );

        if (index !== -1) {
            customTime.remove(index);
        }
    }}
/>

            </View>

        </View>
    );
}
