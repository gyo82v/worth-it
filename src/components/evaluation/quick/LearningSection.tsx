import { Controller, useFormContext } from "react-hook-form";
import { View } from "react-native";
import { useTranslation } from "react-i18next";
import FormSectionHeading from "./FormSectionHeading";
import {FieldDivider} from "@/components/ui/dividers/basicDividers";
import QuickRatingQuestion from "./QuickRatingQuestion";

import type {Rating, QuickEvaluationFormValues } from "@/types/quickEvaluation";

type LearningQuestion =
    | "skillDevelopment"
    | "careerRelevance"
    | "networking";

export default function LearningSection() {

    const { control } = useFormContext<QuickEvaluationFormValues>();

    const { t } = useTranslation("evaluation");

    function createLabels(question: LearningQuestion): Record<Rating, string> {

        const base = `quick.learning.questions.${question}.scale`;

        return {
            1: t(`${base}.1.label`),
            2: t(`${base}.2.label`),
            3: t(`${base}.3.label`),
            4: t(`${base}.4.label`),
            5: t(`${base}.5.label`),
        };
    }

    return (
    <View className="gap-4">

        <FormSectionHeading
           title={t("quick.learning.title")}
           icon="chart-line"
        />

        <Controller
            control={control}
            name="learning.skillDevelopment"
            render={({ field: { value, onChange }, fieldState }) => (
                <QuickRatingQuestion
                    question={t("quick.learning.questions.skillDevelopment.title")}
                    value={value ?? null}
                    onChange={onChange}
                    labels={createLabels("skillDevelopment")}
                    error={
                        fieldState.error
                            ? t("quick.learning.validation.required")
                            : undefined
                    }
                />
            )}
        />

        <FieldDivider className="my-1" />

        <Controller
            control={control}
            name="learning.careerRelevance"
            render={({ field: { value, onChange }, fieldState }) => (
                <QuickRatingQuestion
                    question={t("quick.learning.questions.careerRelevance.title")}
                    value={value ?? null}
                    onChange={onChange}
                    labels={createLabels("careerRelevance")}
                    error={
                        fieldState.error
                            ? t("quick.learning.validation.required")
                            : undefined
                    }
                />
            )}
        />

        <FieldDivider className="my-1" />

        <Controller
            control={control}
            name="learning.networking"
            render={({ field: { value, onChange }, fieldState }) => (
                <QuickRatingQuestion
                    question={t("quick.learning.questions.networking.title")}
                    value={value ?? null}
                    onChange={onChange}
                    labels={createLabels("networking")}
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

