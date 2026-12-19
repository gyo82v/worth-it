
import { Controller, useFormContext } from "react-hook-form";
import { View } from "react-native";
import { useTranslation } from "react-i18next";

import EvaluationSectionHeading from "@/components/evaluation/shared/EvaluationSectionHeading";

import AdvancedRatingQuestion, {type AdvancedRatingScale} from "./AdvancedRatingQuestion";

import type {AdvancedEvaluationFormValues} from "@/types/advancedEvaluation";

import {FieldDivider} from "@/components/ui/dividers/basicDividers";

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
    // RATING LABELS
    // ========================================

    function createScale(
        question: SatisfactionQuestion
    ): AdvancedRatingScale {

        const base = `advanced.satisfaction.questions.${question}.scale`;

        return {
            1: t(`${base}.1.label`),
            2: t(`${base}.2.label`),
            3: t(`${base}.3.label`),
            4: t(`${base}.4.label`),
            5: t(`${base}.5.label`),
        };
    }


    const notRelevantLabel = t(
        "advanced.satisfaction.answerStates.notRelevant",
        { defaultValue: "Not relevant" }
    );


    return (
        <View className="gap-4">

            {/* SECTION HEADING */}

            <EvaluationSectionHeading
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
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("colleagues")}
                        notRelevantLabel={notRelevantLabel}
                    />
                )}
            />


            <FieldDivider className="my-1" />


            {/* MANAGEMENT */}

            <Controller
                control={control}
                name="satisfaction.management"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.satisfaction.questions.management.title")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("management")}
                        notRelevantLabel={notRelevantLabel}
                    />
                )}
            />


            <FieldDivider />


            {/* WORK-LIFE BALANCE */}

            <Controller
                control={control}
                name="satisfaction.workLifeBalance"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.satisfaction.questions.workLifeBalance.title")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("workLifeBalance")}
                        notRelevantLabel={notRelevantLabel}
                    />
                )}
            />


            <FieldDivider className="my-1" />


            {/* STRESS MANAGEABILITY */}

            <Controller
                control={control}
                name="satisfaction.stressManageability"
                render={({ field }) => (
                    <AdvancedRatingQuestion
                        question={t("advanced.satisfaction.questions.stressManageability.title")}
                        value={field.value}
                        onChange={field.onChange}
                        scale={createScale("stressManageability")}
                        notRelevantLabel={notRelevantLabel}
                    />
                )}
            />

        </View>
    );
}

