
import { Controller, useFormContext } from "react-hook-form";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import EvaluationSectionHeading from "@/components/evaluation/shared/EvaluationSectionHeading";
import {FieldDivider} from "@/components/ui/dividers/basicDividers";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";

import AdvancedRatingQuestion, {type AdvancedRatingScale} from "./AdvancedRatingQuestion";

import type {AdvancedEvaluationFormValues} from "@/types/advancedEvaluation";


type CareerQuestion =
    | "skillDevelopment"
    | "networking"
    | "curriculumRelevance";


const ACADEMIC_OPTIONS = ["yes", "no"] as const;


// ============================================
// ACADEMIC ANSWER OPTION
// ============================================

function AcademicOption({
    value,
    selected,
    label,
    onPress,
}: {
    value: "yes" | "no";
    selected: boolean;
    label: string;
    onPress: (value: "yes" | "no") => void;
}) {
    const { theme } = useTheme();

    return (
        <Pressable
            onPress={() => onPress(value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            className="rounded-lg border px-3 py-2"
            style={{
                borderColor: selected ? theme.primary : theme.border,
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
// ACADEMIC EXCLUSION OPTION
// ============================================

function AcademicExcludedOption({
    selected,
    label,
    onPress,
}: {
    selected: boolean;
    label: string;
    onPress: () => void;
}) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={label}
            className="min-h-9 flex-row items-center gap-1 rounded-md border px-2"
            style={{
                borderColor: "#D97706",
                backgroundColor: selected
                    ? "rgba(217, 119, 6, 0.12)"
                    : "transparent",
            }}
        >
            <Ionicons
                name={
                    selected
                        ? "checkmark-circle"
                        : "remove-circle-outline"
                }
                size={16}
                color="#D97706"
            />

            <AppText
                variant="caption"
                style={{
                    color: "#D97706",
                    fontWeight: "600",
                }}
            >
                {label}
            </AppText>
        </Pressable>
    );
}


// ============================================
// COMPONENT
// ============================================

export default function CareerSection() {

    const { control } =
        useFormContext<AdvancedEvaluationFormValues>();

    const { t } = useTranslation("evaluation");


    // ========================================
    // RATING LABELS
    // ========================================

    function createScale(question: CareerQuestion): AdvancedRatingScale {

        const base = `advanced.career.questions.${question}.scale`;

        return {
            1: t(`${base}.1.label`),
            2: t(`${base}.2.label`),
            3: t(`${base}.3.label`),
            4: t(`${base}.4.label`),
            5: t(`${base}.5.label`),
        };
    }


    const notRelevantLabel = t(
        "advanced.career.answerStates.notRelevant",
        { defaultValue: "Not relevant" }
    );


    return (
        <View className="gap-4">

            {/* SECTION HEADING */}

            <EvaluationSectionHeading
                title={t("advanced.career.title")}
                icon="chart-line"
            />


            {/* SKILL DEVELOPMENT */}

            <Controller
                control={control}
                name="career.skillDevelopment"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.career.questions.skillDevelopment.title")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("skillDevelopment")}
                        notRelevantLabel={notRelevantLabel}
                    />
                )}
            />


            <FieldDivider className="my-1" />


            {/* NETWORKING */}

            <Controller
                control={control}
                name="career.networking"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.career.questions.networking.title")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("networking")}
                        notRelevantLabel={notRelevantLabel}
                    />
                )}
            />


            <FieldDivider className="my-1" />


            {/* ACADEMIC CREDITS */}

            <Controller
                control={control}
                name="career.academicCredits"
                render={({ field }) => {

                    const isExcluded = field.value === "excluded";

                    return (
                        <View className="gap-2">

                            <View className="flex-row items-center justify-between gap-3">

                                <View className="flex-1">
                                    <AppText variant="label">
                                        {t("advanced.career.questions.academicCredits.title")}
                                    </AppText>
                                </View>

                                <AcademicExcludedOption
                                    selected={isExcluded}
                                    label={notRelevantLabel}
                                    onPress={() =>
                                        field.onChange(
                                            isExcluded ? null : "excluded"
                                        )
                                    }
                                />

                            </View>

                            <AppText variant="bodySmall" color="muted">
                                {t("advanced.career.questions.academicCredits.helper")}
                            </AppText>

                            <View className="flex-row flex-wrap gap-2">

                                {ACADEMIC_OPTIONS.map((option) => (

                                    <AcademicOption
                                        key={option}
                                        value={option}
                                        selected={field.value === option}
                                        label={t(`advanced.career.questions.academicCredits.options.${option}`)}
                                        onPress={(value) =>
                                            field.onChange(
                                                field.value === value
                                                    ? null
                                                    : value
                                            )
                                        }
                                    />

                                ))}

                            </View>

                        </View>
                    );
                }}
            />


            <FieldDivider className="my-1" />


            {/* CURRICULUM RELEVANCE */}

            <Controller
                control={control}
                name="career.curriculumRelevance"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.career.questions.curriculumRelevance.title")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("curriculumRelevance")}
                        notRelevantLabel={notRelevantLabel}
                    />
                )}
            />

        </View>
    );
}

