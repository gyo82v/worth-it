import { Controller, useFormContext } from "react-hook-form";
import { Pressable, View } from "react-native";
import { useTranslation } from "react-i18next";
import FormSectionHeading from "./FormSectionHeading";

import {
    AppText,
    TextField,
} from "@/components/ui";

import { useTheme } from "@/theme";

import type {
    EvaluationPeriod,
    QuickEvaluationFormValues,
} from "@/types/quickEvaluation";

const PERIODS: EvaluationPeriod[] = [
    "week",
    "month",
    "year",
];

interface FinancialSectionProps {
    currency: string;
}

export default function FinancialSection({
    currency,
}: FinancialSectionProps) {

    const { control, formState: { errors } } =
        useFormContext<QuickEvaluationFormValues>();

    const { t } = useTranslation("evaluation");
    const { theme } = useTheme();

    return (
        <View className="gap-4">

            {/* SECTION TITLE */}

            <FormSectionHeading
              title={t("quick.financial.title")}
              icon="wallet-outline"
              rightContent={
                <AppText variant="caption" color="primary">
                  {currency}
                </AppText>
              }
            />


            {/* EVALUATION PERIOD */}

            <View className="gap-2">

                <AppText variant="label">
                    {t("quick.financial.period.label")}
                </AppText>

                <Controller
                    control={control}
                    name="financial.period"
                    render={({ field: { value, onChange } }) => (

                        <View className="flex-row gap-2">

                            {PERIODS.map((period) => {

                                const selected = value === period;

                                return (
                                    <Pressable
                                        key={period}
                                        onPress={() => onChange(period)}
                                        accessibilityRole="button"
                                        accessibilityState={{ selected }}
                                        className="flex-1 min-h-11 items-center justify-center rounded-lg border"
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
                                            {t(`quick.financial.period.${period}`)}
                                        </AppText>

                                    </Pressable>
                                );
                            })}

                        </View>

                    )}
                />

                <AppText variant="caption" color="muted">
                    {t("quick.financial.period.helper")}
                </AppText>

            </View>


            {/* TAKE-HOME PAY */}

            <Controller
                control={control}
                name="financial.incomeAfterTax"
                render={({ field: { value, onChange, onBlur } }) => (

                    <TextField
                        label={t("quick.financial.income.label")}
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder={t("quick.financial.income.placeholder")}
                        keyboardType="decimal-pad"
                        error={
                            errors.financial?.incomeAfterTax
                                ? t("quick.financial.validation.invalidAmount")
                                : undefined
                        }
                    />

                )}
            />


            {/* EXTRA BENEFITS */}

            <Controller
                control={control}
                name="financial.benefitsValue"
                render={({ field: { value, onChange, onBlur } }) => (

                    <TextField
                        label={t("quick.financial.benefits.label")}
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder={t("quick.financial.benefits.placeholder")}
                        keyboardType="decimal-pad"
                        helperText={t("quick.financial.benefits.helper")}
                        error={
                            errors.financial?.benefitsValue
                                ? t("quick.financial.validation.invalidAmount")
                                : undefined
                        }
                    />

                )}
            />


            {/* WORK EXPENSES */}

            <Controller
                control={control}
                name="financial.jobExpenses"
                render={({ field: { value, onChange, onBlur } }) => (

                    <TextField
                        label={t("quick.financial.expenses.label")}
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder={t("quick.financial.expenses.placeholder")}
                        keyboardType="decimal-pad"
                        helperText={t("quick.financial.expenses.helper")}
                        error={
                            errors.financial?.jobExpenses
                                ? t("quick.financial.validation.invalidAmount")
                                : undefined
                        }
                    />

                )}
            />


            {/* TOTAL HOURS */}

            <Controller
                control={control}
                name="financial.totalCommittedHours"
                render={({ field: { value, onChange, onBlur } }) => (

                    <TextField
                        label={t("quick.financial.hours.label")}
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder={t("quick.financial.hours.placeholder")}
                        keyboardType="decimal-pad"
                        helperText={t("quick.financial.hours.helper")}
                        error={
                            errors.financial?.totalCommittedHours
                                ? t("quick.financial.validation.invalidHours")
                                : undefined
                        }
                    />

                )}
            />

        </View>
    );
}
