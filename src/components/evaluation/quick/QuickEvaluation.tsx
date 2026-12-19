import { useEffect, useMemo } from "react";
import {FormProvider, useForm} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import {createQuickEvaluationSchema, type QuickEvaluationFormOutput} from "./quickEvaluationSchema"

import { View } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

import {AppScreen, AppText, Button} from "@/components/ui";

import FinancialSection from "./FinancialSection";
import LearningSection from "./LearningSection";
import SatisfactionSection from "./SatisfactionSection";
import {SectionDivider} from "@/components/ui/dividers/basicDividers";

import { useQuickEvaluationFlow } from "@/providers/QuickEvaluationFlowProvider";

import { calculateQuickEvaluationResult } from "@/utils/quickEvaluation";

import type {
    QuickEvaluationFormValues,
    QuickEvaluationInput
} from "@/types/quickEvaluation";



// ============================================
// COMPONENT
// ============================================

export default function QuickEvaluation() {

    const router = useRouter();

    const { t } = useTranslation("evaluation");

    const {
        preferences,
        setResult,
    } = useQuickEvaluationFlow();

    const quickEvaluationSchema = useMemo(
    () => createQuickEvaluationSchema(
        preferences?.includedOptionalAreas ?? []
    ),
    [preferences?.includedOptionalAreas]
);


    // ========================================
    // ROUTE PROTECTION
    // ========================================

    useEffect(() => {

        if (!preferences) {
            router.replace("/evaluation/quick-setup");
        }

    }, [preferences, router]);


    // ========================================
    // FORM
    // ========================================

    const methods = useForm<
        QuickEvaluationFormValues,
        unknown,
        QuickEvaluationFormOutput
    >({

        resolver: zodResolver(quickEvaluationSchema),

        mode: "onBlur",

        defaultValues: {

            financial: {
                period: "month",
                incomeAfterTax: "",
                benefitsValue: "",
                jobExpenses: "",
                totalCommittedHours: "",
            },

            learning: preferences?.includedOptionalAreas.includes("learning")
                ? {
                    skillDevelopment: null,
                    careerRelevance: null,
                    networking: null,
                }
                : undefined,

            satisfaction: preferences?.includedOptionalAreas.includes("satisfaction")
                ? {
                    colleagues: null,
                    management: null,
                    workLifeBalance: null,
                    stressManageability: null,
                }
                : undefined,

        },
    });


    if (!preferences) {
        return null;
    }


    // ========================================
    // FORM SUBMISSION
    // ========================================

    function onSubmit(values: QuickEvaluationFormOutput) {
        if (!preferences) {
          router.replace("/evaluation/quick-setup");
          return;
        }

        // Convert the validated form values into our evaluation model.
        const input: QuickEvaluationInput = {

            financial: {
                period: values.financial.period,
                incomeAfterTax: values.financial.incomeAfterTax,
                benefitsValue: values.financial.benefitsValue,
                jobExpenses: values.financial.jobExpenses,
                totalCommittedHours: values.financial.totalCommittedHours,
            },

        };


        // Add Learning only when included.
        if (
            preferences.includedOptionalAreas.includes("learning") &&
            values.learning
        ) {
            input.learning = values.learning;
        }


        // Add Satisfaction only when included.
        if (
            preferences.includedOptionalAreas.includes("satisfaction") &&
            values.satisfaction
        ) {
            input.satisfaction = values.satisfaction;
        }


        // Calculate the complete result.
        const result = calculateQuickEvaluationResult(
            input,
            preferences
        );


        // Store it for the Results screen.
        setResult(result);

        // Navigate to Results.
        router.push("/evaluation/quick-results");
    }


    // ========================================
    // RENDER
    // ========================================

    return (

        <FormProvider {...methods}>

            <AppScreen scrollable>

                <View className="flex-1 gap-5 py-6">

                    {/* Page introduction */}
                    <View className="gap-2">

                        <AppText variant="h1">
                            {t("quick.title")}
                        </AppText>

                        <AppText color="muted">
                            {t("quick.description")}
                        </AppText>

                    </View>


                    {/* FINANCIAL */}
<FinancialSection currency={preferences.currency} />

{/* OPTIONAL AREAS */}
{(
    preferences.includedOptionalAreas.includes("learning") ||
    preferences.includedOptionalAreas.includes("satisfaction")
) && (
    <SectionDivider className="my-2" />
)}

{preferences.includedOptionalAreas.includes("learning") && (
    <LearningSection />
)}

{(
    preferences.includedOptionalAreas.includes("learning") &&
    preferences.includedOptionalAreas.includes("satisfaction")
) && (
    <SectionDivider className="my-2" />
)}

{preferences.includedOptionalAreas.includes("satisfaction") && (
    <SatisfactionSection />
)}


                    {/* Submit */}
                    <Button
                        fullWidth
                        size="lg"
                        onPress={methods.handleSubmit(onSubmit)}
                    >
                        {t("quick.submit")}
                    </Button>

                </View>

            </AppScreen>

        </FormProvider>

    );
}



