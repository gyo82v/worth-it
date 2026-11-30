
import { Controller, useFormContext } from "react-hook-form";
import { View } from "react-native";
import { useTranslation } from "react-i18next";

import { AppText } from "@/components/ui";

import RatingQuestion from "../RatingQuestion";

import type { RatingScale } from "../RatingQuestion";

import type {
    Rating,
    QuickEvaluationFormValues,
} from "@/types/quickEvaluation";


type LearningQuestion =
    | "skillDevelopment"
    | "careerRelevance"
    | "networking";


export default function LearningSection() {

    const { control } =
        useFormContext<QuickEvaluationFormValues>();

    const { t } = useTranslation("evaluation");


    // ========================================
    // RATING SCALES
    // ========================================

    function createScale(question: LearningQuestion): RatingScale {

        const base = `quick.learning.questions.${question}.scale`;

        const createOption = (rating: Rating) => ({
            label: t(`${base}.${rating}.label`),
            description: t(`${base}.${rating}.description`),
        });

        return {
            1: createOption(1),
            2: createOption(2),
            3: createOption(3),
            4: createOption(4),
            5: createOption(5),
        };
    }

    const skillDevelopmentScale = createScale("skillDevelopment");
    const careerRelevanceScale = createScale("careerRelevance");
    const networkingScale = createScale("networking");


    // ========================================
    // RENDER
    // ========================================

    return (
        <View className="gap-5">

            {/* SECTION INTRODUCTION */}
            <View className="gap-1">

                <AppText variant="h2">
                    {t("quick.learning.title")}
                </AppText>

                <AppText color="muted">
                    {t("quick.learning.description")}
                </AppText>

            </View>


            {/* SKILL DEVELOPMENT */}
            <Controller
                control={control}
                name="learning.skillDevelopment"
                render={({ field: { value, onChange }, fieldState }) => (

                    <RatingQuestion
                        question={t("quick.learning.questions.skillDevelopment.title")}
                        helperText={t("quick.learning.questions.skillDevelopment.helper")}
                        value={value ?? null}
                        onChange={onChange}
                        scale={skillDevelopmentScale}
                        notApplicableLabel={t("common.notApplicable")}
                        error={
                            fieldState.error
                                ? t("quick.learning.validation.required")
                                : undefined
                        }
                    />

                )}
            />


            {/* CAREER RELEVANCE */}
            <Controller
                control={control}
                name="learning.careerRelevance"
                render={({ field: { value, onChange }, fieldState }) => (

                    <RatingQuestion
                        question={t("quick.learning.questions.careerRelevance.title")}
                        helperText={t("quick.learning.questions.careerRelevance.helper")}
                        value={value ?? null}
                        onChange={onChange}
                        scale={careerRelevanceScale}
                        notApplicableLabel={t("common.notApplicable")}
                        error={
                            fieldState.error
                                ? t("quick.learning.validation.required")
                                : undefined
                        }
                    />

                )}
            />


            {/* NETWORKING */}
            <Controller
                control={control}
                name="learning.networking"
                render={({ field: { value, onChange }, fieldState }) => (

                    <RatingQuestion
                        question={t("quick.learning.questions.networking.title")}
                        helperText={t("quick.learning.questions.networking.helper")}
                        value={value ?? null}
                        onChange={onChange}
                        scale={networkingScale}
                        notApplicableLabel={t("common.notApplicable")}
                        error={
                            fieldState.error
                                ? t("quick.learning.validation.required")
                                : undefined
                        }
                    />

                )}
            />

        </View>
    );
}

