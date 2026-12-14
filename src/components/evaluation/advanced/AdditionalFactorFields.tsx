
import { Pressable, View } from "react-native";

import { useTheme } from "@/theme";

import { AppText, TextField } from "@/components/ui";

import { useTranslation } from "react-i18next";

import type {
    AdvancedAdditionalYesNoValue,
    AdvancedFactorFormImpact,
    AdvancedFactorImpact,
} from "@/types/advancedEvaluation";

// ============================================
// CHOICE FIELD
// ============================================

export interface FactorOption<T extends string> {
    value: T;
    label: string;
}

export function ChoiceFactorField<T extends string>({
    title,
    helperText,
    value,
    options,
    onChange,
}: {
    title: string;
    helperText?: string;
    value: T | null;
    options: FactorOption<T>[];
    onChange: (value: T | null) => void;
}) {
    const { theme } = useTheme();

    return (
        <View className="gap-3">
            <View className="gap-1">
                <AppText variant="title">{title}</AppText>

                {helperText && (
                    <AppText variant="bodySmall" color="muted">
                        {helperText}
                    </AppText>
                )}
            </View>

            <View className="flex-row flex-wrap gap-2">
                {options.map((option) => {
                    const selected = value === option.value;

                    return (
                        <Pressable
                            key={option.value}
                            onPress={() =>
                                onChange(selected ? null : option.value)
                            }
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
        </View>
    );
}

// ============================================
// YES / NO WITH OPTIONAL NUMERIC DETAIL
// ============================================

export function BenefitYesNoField({
    title,
    helperText,
    answer,
    detail,
    detailLabel,
    detailPlaceholder,
    onAnswerChange,
    onDetailChange,
}: {
    title: string;
    helperText?: string;
    answer: AdvancedAdditionalYesNoValue | null;
    detail: string;
    detailLabel: string;
    detailPlaceholder: string;
    onAnswerChange: (value: AdvancedAdditionalYesNoValue | null) => void;
    onDetailChange: (value: string) => void;
}) {
    const { t } = useTranslation("evaluation");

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

    return (
        <View className="gap-3">
            <ChoiceFactorField
                title={title}
                helperText={helperText}
                value={answer}
                options={yesNoOptions}
                onChange={onAnswerChange}
            />

            {answer === "yes" && (
                <TextField
                    label={detailLabel}
                    value={detail}
                    onChangeText={onDetailChange}
                    placeholder={detailPlaceholder}
                    keyboardType="decimal-pad"
                />
            )}
        </View>
    );
}

// ============================================
// IMPACT SELECTOR
// ============================================

export interface ImpactOption {
    value: AdvancedFactorImpact;
    label: string;
}

export function ImpactSelector({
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
