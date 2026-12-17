
import { useEffect, useState } from "react";
import {
    FormProvider,
    useForm,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { View } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

import {
    AppScreen,
    AppText,
    Button,
} from "@/components/ui";

import FinancialSection from "./advanced/FinancialSection";
import CareerSection from "./advanced/CareerSection";
import SatisfactionSection from "./advanced/SatisfactionSection";
import AdditionalFactorsSection, {
    createEmptyAdvancedAdditionalFactorsFormValues,
} from "./advanced/AdditionalFactorsSection";

import {
    advancedEvaluationSchema,
    type AdvancedEvaluationSchemaOutput,
} from "./advanced/advancedEvaluationSchema";

import { useAdvancedEvaluationFlow } from "@/providers/AdvancedEvaluationFlowProvider";

import { calculateAdvancedEvaluationResult } from "@/utils/advancedEvaluation";
import AdvancedReviewSection, {
    type AdvancedReviewStep,
} from "./advanced/AdvancedReviewSection";

import type {
    AdvancedEvaluationFormValues,
    AdvancedEvaluationInput,
} from "@/types/advancedEvaluation";

import { useTheme } from "@/theme";



// ============================================
// COMPONENT
// ============================================

type EvaluationStep = 0 | 1 | 2 | 3 | 4;

const TOTAL_SECTIONS = 4;


export default function AdvancedEvaluation() {

    const router = useRouter();

    const { t } = useTranslation("evaluation");
    const { theme } = useTheme();

    const {
        preferences,
        setResult,
    } = useAdvancedEvaluationFlow();

    const [currentStep, setCurrentStep] = useState<EvaluationStep>(0);
    
    const [isEditingFromReview, setIsEditingFromReview] = useState(false);

    // ========================================
    // ROUTE PROTECTION
    // ========================================

    useEffect(() => {

        if (!preferences) {
            router.replace("/evaluation/advanced-setup");
        }

    }, [preferences, router]);


    // ========================================
    // FORM
    // ========================================

    const methods = useForm<
        AdvancedEvaluationFormValues,
        unknown,
        AdvancedEvaluationSchemaOutput
    >({

        resolver: zodResolver(advancedEvaluationSchema),

        mode: "onBlur",

        defaultValues: {

            personalisation: {
                mainGoal: preferences?.mainGoal ?? "balanced",
                currency: preferences?.currency ?? "EUR",
                minimumHourlyEarnings:
                    preferences?.minimumHourlyEarnings?.toString() ?? "",
            },

            financial: {
                period: "month",

                income: {
                    baseSalaryAfterTax: "",
                    bonuses: "",
                    tipsAndCommissions: "",
                    customIncome: [],
                },

                expenses: {
                    transport: "",
                    meals: "",
                    uniformAndEquipment: "",
                    trainingAndCertifications: "",
                    customExpenses: [],
                },

                time: {
                    paidWorkingHours: "",
                    unpaidOvertime: "",
                    commuting: "",
                    homePreparation: "",
                    trainingOutsideWork: "",
                    customTime: [],
                },
            },

            career: {
                skillDevelopment: null,
                networking: null,
                academicCredits: null,
                curriculumRelevance: null,
            },

            satisfaction: {
                colleagues: null,
                management: null,
                workLifeBalance: null,
                stressManageability: null,
            },

            additionalFactors:
                createEmptyAdvancedAdditionalFactorsFormValues(),

        },

    });


    if (!preferences) {
        return null;
    }


    // ========================================
    // STEP NAVIGATION
    // ========================================

    const stepFields = [
        "financial",
        "career",
        "satisfaction",
        "additionalFactors",
    ] as const;

    async function handleNext() {

        // Validate the current section before moving on.
        const isValid = await methods.trigger(
            stepFields[currentStep as 0 | 1 | 2 | 3]
        );

        if (!isValid) return;

        setCurrentStep((previous) =>
            Math.min(previous + 1, 4) as EvaluationStep
        );
    }


    function handleBack() {

        if (currentStep === 0) {
            router.back();
            return;
        }

        setCurrentStep((previous) =>
            Math.max(previous - 1, 0) as EvaluationStep
        );
    }

    function handleEditSection(step: AdvancedReviewStep) {
    setIsEditingFromReview(true);
    setCurrentStep(step);
}


async function handleReturnToReview() {

    const isValid = await methods.trigger(
        stepFields[currentStep as 0 | 1 | 2 | 3]
    );

    if (!isValid) return;

    setIsEditingFromReview(false);
    setCurrentStep(4);
}


    // ========================================
    // FORM SUBMISSION
    // ========================================

    function onSubmit(values: AdvancedEvaluationSchemaOutput) {

        if (!preferences) {
            router.replace("/evaluation/advanced-setup");
            return;
        }


        // Build the complete evaluation input.
        const input: AdvancedEvaluationInput = {

            personalisation: {
                ...values.personalisation,
                weights: preferences.weights,
            },

            financial: values.financial,

            career: values.career,

            satisfaction: values.satisfaction,

            additionalFactors: values.additionalFactors,

        };


        // Calculate the complete result.
        const result = calculateAdvancedEvaluationResult(input);


        // Store the result.
        setResult(result);


        // Navigate to Results.
        router.push("/evaluation/advanced-results");
    }


    // ========================================
    // RENDER
    // ========================================

    return (

        <FormProvider {...methods}>

            <AppScreen scrollable>

                <View className="flex-1 gap-5 px-4 py-6">

                    {/* PROGRESS INDICATOR */}

{currentStep < TOTAL_SECTIONS && (
    <View className="flex-row items-center gap-3">

        {/* PROGRESS BAR */}

        <View
            className="h-1.5 flex-1 overflow-hidden rounded-full"
            style={{
                backgroundColor: theme.divider,
            }}
        >
            <View
                className="h-full rounded-full"
                style={{
                    width: `${((currentStep + 1) / TOTAL_SECTIONS) * 100}%`,
                    backgroundColor: theme.primary,
                }}
            />
        </View>

        {/* STEP LABEL */}

        <AppText
            variant="caption"
            color="muted"
        >
            {t("advanced.flow.step", {
                current: currentStep + 1,
                total: TOTAL_SECTIONS,
            })}
        </AppText>

    </View>
)}


                    {/* ================================== */}
                    {/* STEP 1 — FINANCIAL */}
                    {/* ================================== */}

                    {currentStep === 0 && (
                        <FinancialSection
                            currency={preferences.currency}
                        />
                    )}


                    {/* ================================== */}
                    {/* STEP 2 — CAREER */}
                    {/* ================================== */}

                    {currentStep === 1 && (
                        <CareerSection />
                    )}


                    {/* ================================== */}
                    {/* STEP 3 — SATISFACTION */}
                    {/* ================================== */}

                    {currentStep === 2 && (
                        <SatisfactionSection />
                    )}


                    {/* ================================== */}
                    {/* STEP 4 — ADDITIONAL FACTORS */}
                    {/* ================================== */}

                    {currentStep === 3 && (
                        <AdditionalFactorsSection />
                    )}


                    {/* ================================== */}
                    {/* STEP 5 — REVIEW */}
                    {/* ================================== */}

                    {currentStep === 4 && (
                      <AdvancedReviewSection
                        onEdit={handleEditSection}
                      />
                    )}


                    {/* ================================== */}
{/* NAVIGATION BUTTONS */}
{/* ================================== */}

<View className="gap-3 pt-2">

    {/* ADDITIONAL FACTORS — NORMAL FLOW */}

    {currentStep === 3 && !isEditingFromReview ? (

        <>

            <View className="flex-row gap-3">

                <View className="flex-1">
                    <Button
                        fullWidth
                        size="lg"
                        variant="secondary"
                        onPress={handleBack}
                    >
                        {t("advanced.flow.back")}
                    </Button>
                </View>

                <View className="flex-1">
                    <Button
                        fullWidth
                        size="lg"
                        variant="secondary"
                        onPress={handleNext}
                    >
                        {t("advanced.flow.review")}
                    </Button>
                </View>

            </View>

            <Button
                fullWidth
                size="lg"
                onPress={methods.handleSubmit(onSubmit)}
            >
                {t("advanced.flow.viewResults", {
                    defaultValue: "View results",
                })}
            </Button>

        </>

    ) : isEditingFromReview ? (

        /* RETURN TO REVIEW AFTER EDITING */

        <Button
            fullWidth
            size="lg"
            onPress={handleReturnToReview}
        >
            {t("advanced.flow.returnToReview", {
                defaultValue: "Back to review",
            })}
        </Button>

    ) : (

        /* NORMAL NAVIGATION AND REVIEW SCREEN */

        <View className="flex-row gap-3">

            {currentStep > 0 && (
                <View className="flex-1">
                    <Button
                        fullWidth
                        size="lg"
                        variant="secondary"
                        onPress={handleBack}
                    >
                        {t("advanced.flow.back")}
                    </Button>
                </View>
            )}

            <View className="flex-1">

                {currentStep < 4 ? (

                    <Button
                        fullWidth
                        size="lg"
                        onPress={handleNext}
                    >
                        {t("advanced.flow.next")}
                    </Button>

                ) : (

                    <Button
                        fullWidth
                        size="lg"
                        onPress={methods.handleSubmit(onSubmit)}
                    >
                        {t("advanced.flow.viewResults", {
                            defaultValue: "View results",
                        })}
                    </Button>

                )}

            </View>

        </View>

    )}

</View>

                </View>

            </AppScreen>

        </FormProvider>

    );
}

