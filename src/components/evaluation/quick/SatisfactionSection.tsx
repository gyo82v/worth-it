import { Controller, useFormContext } from "react-hook-form";
import { View } from "react-native";
import { useTranslation } from "react-i18next";
import FormSectionHeading from "./FormSectionHeading";
import {FieldDivider} from "@/components/ui/dividers/basicDividers";
import QuickRatingQuestion from "./QuickRatingQuestion";

import type {
    Rating,
    QuickEvaluationFormValues,
} from "@/types/quickEvaluation";

type SatisfactionQuestion =
    | "colleagues"
    | "management"
    | "workLifeBalance"
    | "stressManageability";

export default function SatisfactionSection() {

    const { control } = useFormContext<QuickEvaluationFormValues>();

    const { t } = useTranslation("evaluation");

    function createLabels(question: SatisfactionQuestion): Record<Rating, string> {

        const base = `quick.satisfaction.questions.${question}.scale`;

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
           title={t("quick.satisfaction.title")}
           icon="heart-outline"
        />

        <Controller
            control={control}
            name="satisfaction.colleagues"
            render={({ field: { value, onChange }, fieldState }) => (
                <QuickRatingQuestion
                    question={t("quick.satisfaction.questions.colleagues.title")}
                    value={value ?? null}
                    onChange={onChange}
                    labels={createLabels("colleagues")}
                    allowNotApplicable
                    notApplicableLabel={t("common.notApplicable")}
                    error={
                        fieldState.error
                            ? t("quick.satisfaction.validation.required")
                            : undefined
                    }
                />
            )}
        />

        <FieldDivider className="my-1" />

        <Controller
            control={control}
            name="satisfaction.management"
            render={({ field: { value, onChange }, fieldState }) => (
                <QuickRatingQuestion
                    question={t("quick.satisfaction.questions.management.title")}
                    value={value ?? null}
                    onChange={onChange}
                    labels={createLabels("management")}
                    allowNotApplicable
                    notApplicableLabel={t("common.notApplicable")}
                    error={
                        fieldState.error
                            ? t("quick.satisfaction.validation.required")
                            : undefined
                    }
                />
            )}
        />

        <FieldDivider className="my-1" />

        <Controller
            control={control}
            name="satisfaction.workLifeBalance"
            render={({ field: { value, onChange }, fieldState }) => (
                <QuickRatingQuestion
                    question={t("quick.satisfaction.questions.workLifeBalance.title")}
                    value={value ?? null}
                    onChange={onChange}
                    labels={createLabels("workLifeBalance")}
                    error={
                        fieldState.error
                            ? t("quick.satisfaction.validation.required")
                            : undefined
                    }
                />
            )}
        />

        <FieldDivider className="my-1" />

        <Controller
            control={control}
            name="satisfaction.stressManageability"
            render={({ field: { value, onChange }, fieldState }) => (
                <QuickRatingQuestion
                    question={t("quick.satisfaction.questions.stressManageability.title")}
                    value={value ?? null}
                    onChange={onChange}
                    labels={createLabels("stressManageability")}
                    error={
                        fieldState.error
                            ? t("quick.satisfaction.validation.required")
                            : undefined
                    }
                />
            )}
        />

    </View>
);
}
