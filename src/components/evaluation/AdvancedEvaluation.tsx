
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
import AdvancedReviewSection from "./advanced/AdvancedReviewSection";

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

import type {
    AdvancedEvaluationFormValues,
    AdvancedEvaluationInput,
} from "@/types/advancedEvaluation";


// ============================================
// COMPONENT
// ============================================

type EvaluationStep = 0 | 1 | 2 | 3 | 4;

const TOTAL_SECTIONS = 4;


export default function AdvancedEvaluation() {

    const router = useRouter();

    const { t } = useTranslation("evaluation");

    const {
        preferences,
        setResult,
    } = useAdvancedEvaluationFlow();


    const [currentStep, setCurrentStep] =
        useState<EvaluationStep>(0);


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


    const stepTitles = [
        t("advanced.financial.title"),
        t("advanced.career.title"),
        t("advanced.satisfaction.title"),
        t("advanced.additionalFactors.title"),
        t("advanced.flow.reviewTitle"),
    ];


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

                    {/* PAGE INTRODUCTION */}

                    <View className="gap-2">

                        <AppText variant="h1">
                            {t("advanced.title")}
                        </AppText>

                        <AppText color="muted">
                            {t("advanced.description")}
                        </AppText>

                    </View>


                    {/* STEP INFORMATION */}

                    <View className="gap-2">

                        <AppText variant="caption" color="muted">
                            {t("advanced.flow.step", {
                                current: Math.min(currentStep + 1, TOTAL_SECTIONS),
                                total: TOTAL_SECTIONS,
                            })}
                        </AppText>

                        <View className="h-1.5 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700">

                            <View
                                className="h-full rounded-full bg-blue-500"
                                style={{
                                    width: `${((Math.min(currentStep + 1, TOTAL_SECTIONS)) / TOTAL_SECTIONS) * 100}%`,
                                }}
                            />

                        </View>

                        <AppText variant="h2">
                            {stepTitles[currentStep]}
                        </AppText>

                    </View>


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
                        onEdit={(step) => setCurrentStep(step)}
                      />
                    )}


                    {/* ================================== */}
                    {/* NAVIGATION BUTTONS */}
                    {/* ================================== */}

                    <View className="flex-row gap-3 pt-2">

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
                                    {currentStep === 3
                                        ? t("advanced.flow.review")
                                        : t("advanced.flow.next")}
                                </Button>

                            ) : (

                                <Button
                                    fullWidth
                                    size="lg"
                                    onPress={methods.handleSubmit(onSubmit)}
                                >
                                    {t("advanced.flow.calculate")}
                                </Button>

                            )}

                        </View>

                    </View>

                </View>

            </AppScreen>

        </FormProvider>

    );
}

