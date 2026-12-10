
import { Controller, useFormContext } from "react-hook-form";
import { View } from "react-native";
import { useTranslation } from "react-i18next";

import FormDivider from "../quick/FormDivider";
import FormSectionHeading from "../quick/FormSectionHeading";

import AdvancedRatingQuestion, {
    type AdvancedRatingScale,
} from "./AdvancedRatingQuestion";

import type {
    AdvancedRating,
    AdvancedEvaluationFormValues,
} from "@/types/advancedEvaluation";


type SatisfactionQuestion =
    | "colleagues"
    | "management"
    | "workLifeBalance"
    | "stressManageability";


export default function SatisfactionSection() {

    const { control } =
        useFormContext<AdvancedEvaluationFormValues>();

    const { t } = useTranslation("evaluation");


    // ========================================
    // RATING LABELS AND DESCRIPTIONS
    // ========================================

    function createScale(
        question: SatisfactionQuestion
    ): AdvancedRatingScale {

        const base = `advanced.satisfaction.questions.${question}.scale`;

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
                title={t("advanced.satisfaction.title")}
                icon="heart"
            />


            {/* COLLEAGUES */}

            <Controller
                control={control}
                name="satisfaction.colleagues"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.satisfaction.questions.colleagues.title")}
                        helperText={t("advanced.satisfaction.questions.colleagues.helper")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("colleagues")}
                        allowNotApplicable
                        notApplicableLabel={t("advanced.satisfaction.answerStates.notApplicable")}
                        unknownLabel={t("advanced.satisfaction.answerStates.unknown")}
                    />
                )}
            />


            <FormDivider />


            {/* MANAGEMENT */}

            <Controller
                control={control}
                name="satisfaction.management"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.satisfaction.questions.management.title")}
                        helperText={t("advanced.satisfaction.questions.management.helper")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("management")}
                        allowNotApplicable
                        notApplicableLabel={t("advanced.satisfaction.answerStates.notApplicable")}
                        unknownLabel={t("advanced.satisfaction.answerStates.unknown")}
                    />
                )}
            />


            <FormDivider />


            {/* WORK-LIFE BALANCE */}

            <Controller
                control={control}
                name="satisfaction.workLifeBalance"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.satisfaction.questions.workLifeBalance.title")}
                        helperText={t("advanced.satisfaction.questions.workLifeBalance.helper")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("workLifeBalance")}
                        allowNotApplicable={false}
                        notApplicableLabel={t("advanced.satisfaction.answerStates.notApplicable")}
                        unknownLabel={t("advanced.satisfaction.answerStates.unknown")}
                    />
                )}
            />


            <FormDivider />


            {/* STRESS MANAGEABILITY */}

            <Controller
                control={control}
                name="satisfaction.stressManageability"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.satisfaction.questions.stressManageability.title")}
                        helperText={t("advanced.satisfaction.questions.stressManageability.helper")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("stressManageability")}
                        allowNotApplicable={false}
                        notApplicableLabel={t("advanced.satisfaction.answerStates.notApplicable")}
                        unknownLabel={t("advanced.satisfaction.answerStates.unknown")}
                    />
                )}
            />

        </View>
    );
}
