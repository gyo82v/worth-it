
import { Controller, useFormContext } from "react-hook-form";
import { Pressable, View } from "react-native";
import { useTranslation } from "react-i18next";

import FormDivider from "../quick/FormDivider";
import FormSectionHeading from "../quick/FormSectionHeading";

import {
    AppText,
} from "@/components/ui";

import { useTheme } from "@/theme";

import AdvancedRatingQuestion, {
    type AdvancedRatingScale,
} from "./AdvancedRatingQuestion";

import type {
    AdvancedRating,
    AdvancedEvaluationFormValues,
    AdvancedYesNoAnswer,
} from "@/types/advancedEvaluation";


type CareerQuestion =
    | "skillDevelopment"
    | "networking"
    | "curriculumRelevance";


const ACADEMIC_OPTIONS: AdvancedYesNoAnswer[] = [
    "yes",
    "no",
    "notApplicable",
    "unknown",
];


// ============================================
// ACADEMIC ANSWER OPTION
// ============================================

function AcademicOption({
    value,
    selected,
    label,
    onPress,
}: {
    value: AdvancedYesNoAnswer;
    selected: boolean;
    label: string;
    onPress: (value: AdvancedYesNoAnswer) => void;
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
// COMPONENT
// ============================================

export default function CareerSection() {

    const { control } =
        useFormContext<AdvancedEvaluationFormValues>();

    const { t } = useTranslation("evaluation");


    // ========================================
    // RATING LABELS AND DESCRIPTIONS
    // ========================================

    function createScale(question: CareerQuestion): AdvancedRatingScale {

        const base = `advanced.career.questions.${question}.scale`;

        return {
            1: {
                label: t(`${base}.1.label`),
                description: t(`${base}.1.description`),
            },
            2: {
                label: t(`${base}.2.label`),
                description: t(`${base}.2.description`),
            },
            3: {
                label: t(`${base}.3.label`),
                description: t(`${base}.3.description`),
            },
            4: {
                label: t(`${base}.4.label`),
                description: t(`${base}.4.description`),
            },
            5: {
                label: t(`${base}.5.label`),
                description: t(`${base}.5.description`),
            },
        };
    }


    return (
        <View className="gap-4">

            {/* SECTION HEADING */}

            <FormSectionHeading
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
                        helperText={t("advanced.career.questions.skillDevelopment.helper")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("skillDevelopment")}
                        notApplicableLabel={t("advanced.career.answerStates.notApplicable")}
                        unknownLabel={t("advanced.career.answerStates.unknown")}
                    />
                )}
            />


            <FormDivider />


            {/* NETWORKING */}

            <Controller
                control={control}
                name="career.networking"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.career.questions.networking.title")}
                        helperText={t("advanced.career.questions.networking.helper")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("networking")}
                        notApplicableLabel={t("advanced.career.answerStates.notApplicable")}
                        unknownLabel={t("advanced.career.answerStates.unknown")}
                    />
                )}
            />


            <FormDivider />


            {/* ACADEMIC CREDITS */}

            <Controller
                control={control}
                name="career.academicCredits"
                render={({ field }) => (

                    <View className="gap-3">

                        <View className="gap-1">

                            <AppText variant="title">
                                {t("advanced.career.questions.academicCredits.title")}
                            </AppText>

                            <AppText variant="bodySmall" color="muted">
                                {t("advanced.career.questions.academicCredits.helper")}
                            </AppText>

                        </View>


                        <View className="flex-row flex-wrap gap-2">

                            {ACADEMIC_OPTIONS.map((option) => (

                                <AcademicOption
                                    key={option}
                                    value={option}
                                    selected={field.value === option}
                                    label={t(`advanced.career.questions.academicCredits.options.${option}`)}
                                    onPress={(value) =>
                                        field.onChange(
                                            field.value === value ? null : value
                                        )
                                    }
                                />

                            ))}

                        </View>

                    </View>

                )}
            />


            <FormDivider />


            {/* CURRICULUM RELEVANCE */}

            <Controller
                control={control}
                name="career.curriculumRelevance"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.career.questions.curriculumRelevance.title")}
                        helperText={t("advanced.career.questions.curriculumRelevance.helper")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("curriculumRelevance")}
                        notApplicableLabel={t("advanced.career.answerStates.notApplicable")}
                        unknownLabel={t("advanced.career.answerStates.unknown")}
                    />
                )}
            />

        </View>
    );
}
