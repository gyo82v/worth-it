
import { ComponentProps } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import CurrencyPicker from "./shared/CurrencyPicker";
import {CURRENCY_CODES, isCurrencyCode} from "@/data/currencies";
import FormDivider from "./quick/FormDivider";

import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import {
    AppScreen,
    AppText,
    Button,
    TextField,
} from "@/components/ui";

import { useTheme } from "@/theme";

import {
    calculateQuickEvaluationWeights,
    getRequiredOptionalArea,
} from "@/utils/quickEvaluationPreferences";

import type {
    EvaluationGoal,
    EvaluationPreferences,
    OptionalEvaluationArea,
} from "@/types/quickEvaluation";
import EvaluationAreaToggleCard from "./shared/EvaluationAreaToggleCard";
import EvaluationGoalSelector from "./shared/EvaluationGoalSelector";


// ============================================
// FORM VALIDATION
// ============================================

const personalisationSchema = z.object({

    mainGoal: z.enum([
        "money",
        "careerGrowth",
        "satisfaction",
        "balanced",
    ]),

    includedOptionalAreas: z.array(
        z.enum(["learning", "satisfaction"])
    ),

    currency: z.enum(CURRENCY_CODES),

    minimumHourlyEarnings: z
        .string()
        .trim()
        .refine((value) => {
            if (value === "") return true;

            const normalised = value.replace(",", ".");

            return (
                /^\d+(\.\d{1,2})?$/.test(normalised) &&
                Number(normalised) > 0
            );
        }, "invalidHourlyTarget")
        .transform((value) => {
            if (value === "") return null;

            return Number(value.replace(",", "."));
        }),
});

type PersonalisationFormValues =
    z.input<typeof personalisationSchema>;

type PersonalisationFormOutput =
    z.output<typeof personalisationSchema>;


// ============================================
// COMPONENT PROPS
// ============================================

interface PersonalisationScreenProps {
    initialPreferences: EvaluationPreferences | null;
    onContinue: (preferences: EvaluationPreferences) => void;
}


// ============================================
// COMPONENT
// ============================================

export default function PersonalisationScreen({
    initialPreferences,
    onContinue,
}: PersonalisationScreenProps) {

    const { theme } = useTheme();
    const { t } = useTranslation("evaluation");


    // ========================================
    // GOAL OPTIONS
    // ========================================

    const goalOptions: {
        value: Exclude<EvaluationGoal, "balanced">;
        icon: ComponentProps<typeof Ionicons>["name"];
    }[] = [
        {
            value: "money",
            icon: "wallet-outline",
        },
        {
            value: "careerGrowth",
            icon: "school-outline",
        },
        {
            value: "satisfaction",
            icon: "heart-outline",
        },
    ];

    const balancedOption = {
      value: "balanced" as const,
      title: t("quick.setup.balanced.title"),
      description: t("quick.setup.balanced.description"),
      icon: (<Ionicons name="scale-outline" size={24} color={theme.primary} />)
    };

    const priorityOptions = goalOptions.map((goal) => ({
      value: goal.value,
      title: t(`quick.setup.goals.${goal.value}.title`),
      icon: (<Ionicons name={goal.icon} size={24} color={theme.primary} />)
    }));


    // ========================================
    // DEFAULT VALUES
    // ========================================

    const initialGoal = initialPreferences?.mainGoal ?? "balanced";

    const initialAreas =
        initialPreferences?.includedOptionalAreas ??
        ["learning", "satisfaction"];

    const requiredInitialArea = getRequiredOptionalArea(initialGoal);

    // Make sure the main priority area is always included.
    const normalizedInitialAreas = requiredInitialArea
        ? [...new Set([...initialAreas, requiredInitialArea])]
        : initialAreas;


    // ========================================
    // FORM
    // ========================================

    const initialCurrency = initialPreferences?.currency;

    const {
        control,
        handleSubmit,
        getValues,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<
        PersonalisationFormValues,
        unknown,
        PersonalisationFormOutput
    >({
        resolver: zodResolver(personalisationSchema),

        defaultValues: {
            mainGoal: initialGoal,

            includedOptionalAreas: normalizedInitialAreas,

            currency: isCurrencyCode(initialCurrency) ? initialCurrency : "EUR",

            minimumHourlyEarnings:
                initialPreferences?.minimumHourlyEarnings?.toString() ?? "",
        },
    });

    const selectedGoal = useWatch({control,name: "mainGoal",});
    const requiredArea = getRequiredOptionalArea(selectedGoal);

    // ========================================
    // MAIN GOAL HANDLER
    // ========================================

    function handleGoalChange(
        nextGoal: EvaluationGoal,
        onChange: (value: EvaluationGoal) => void
    ) {
        const requiredArea = getRequiredOptionalArea(nextGoal);

        const currentAreas = getValues("includedOptionalAreas");

        if (requiredArea && !currentAreas.includes(requiredArea)) {
            setValue(
                "includedOptionalAreas",
                [...currentAreas, requiredArea],
                {
                    shouldDirty: true,
                    shouldValidate: true,
                }
            );
        }

        onChange(nextGoal);
    }


    // ========================================
    // OPTIONAL AREA HANDLER
    // ========================================

    function handleAreaChange(
    area: OptionalEvaluationArea,
    enabled: boolean,
    currentAreas: OptionalEvaluationArea[],
    onChange: (value: OptionalEvaluationArea[]) => void
) {
    // The main priority area cannot be excluded.
    if (!enabled && requiredArea === area) {
        return;
    }

    const nextAreas = enabled
        ? [...new Set([...currentAreas, area])]
        : currentAreas.filter((current) => current !== area);

    onChange(nextAreas);
}


    // ========================================
    // FORM SUBMISSION
    // ========================================

    function onSubmit(values: PersonalisationFormOutput) {

        const preferences: EvaluationPreferences = {
            mainGoal: values.mainGoal,

            currency: values.currency,

            minimumHourlyEarnings: values.minimumHourlyEarnings,

            includedOptionalAreas: values.includedOptionalAreas,

            weights: calculateQuickEvaluationWeights(
                values.mainGoal,
                values.includedOptionalAreas
            ),
        };

        onContinue(preferences);
    }


    // ========================================
    // RENDER
    // ========================================

    return (
        <AppScreen scrollable>

            <View className="flex-1 gap-5 py-6">

                {/* ================================= */}
                {/* INTRODUCTION */}
                {/* ================================= */}

                <View className="gap-2">
                    <AppText variant="h1">
                        {t("quick.setup.title")}
                    </AppText>

                    <AppText color="muted">
                        {t("quick.setup.description")}
                    </AppText>
                </View>


                {/* ================================= */}
                {/* 1. MAIN PRIORITY */}
                {/* ================================= */}

                <Controller
                    control={control}
                    name="mainGoal"
                    render={({ field: { value, onChange } }) => (

                    <EvaluationGoalSelector
                        title={t("quick.setup.mainPriority")}
                        priorityLabel={t("quick.setup.choosePriority")}
                        selectedGoal={value}
                        onSelect={(nextGoal) => handleGoalChange(nextGoal, onChange)}
                        featuredOption={balancedOption}
                        options={priorityOptions}
                    />
                    )}
                />
                {/* ================================= */}
                {/* 2. ADDITIONAL AREAS */}
                {/* ================================= */}

                <View className="py-2">
                  <FormDivider variant="section" />
                </View>

                <View className="gap-3">

                    <View className="gap-1">
                        <AppText variant="h2">
                            {t("quick.setup.additionalAreas")}
                        </AppText>

                        <AppText variant="bodySmall" color="muted">
                            {t("quick.setup.additionalAreasDescription")}
                        </AppText>
                    </View>


                   <Controller
                      control={control}
                      name="includedOptionalAreas"
                      render={({ field: { value, onChange } }) => (

                        <View className="gap-3">

                           {/* LEARNING */}
                           <EvaluationAreaToggleCard
                             title={t("common.learning")}
                             description={t("quick.setup.learningDescription")}
                             value={value.includes("learning")}
                             onValueChange={(enabled) =>
                               handleAreaChange(
                                "learning",
                                enabled,
                                value,
                                onChange
                               )
                             }
                             disabled={requiredArea === "learning"}
                             statusLabel={
                                requiredArea === "learning"
                                ? t("common.required")
                                : undefined
                              }
                            />

            {/* SATISFACTION */}
            <EvaluationAreaToggleCard
                title={t("common.satisfaction")}
                description={t("quick.setup.satisfactionDescription")}
                value={value.includes("satisfaction")}
                onValueChange={(enabled) =>
                    handleAreaChange(
                        "satisfaction",
                        enabled,
                        value,
                        onChange
                    )
                }
                disabled={requiredArea === "satisfaction"}
                statusLabel={
                    requiredArea === "satisfaction"
                        ? t("common.required")
                        : undefined
                }
            />

        </View>

    )}
/>

                </View>


                {/* ================================= */}
                {/* 3. FINANCIAL TARGET */}
                {/* ================================= */}

                <View className="py-2">
                  <FormDivider variant="section" />
                </View>

                <View className="gap-3">

                    <View className="gap-1">
                        <AppText variant="h2">
                            {t("quick.setup.financialTarget")}
                        </AppText>
                    </View>


                    <View className="gap-3">

                        <Controller
                            control={control}
                            name="minimumHourlyEarnings"
                            render={({ field: { value, onChange, onBlur } }) => (

                                <TextField
                                    label={t("quick.setup.minimumEarnings")}
                                    value={value}
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    placeholder={t("quick.setup.targetPlaceholder")}
                                    keyboardType="decimal-pad"
                                    error={
                                        errors.minimumHourlyEarnings
                                            ? t("quick.setup.invalidHourlyTarget")
                                            : undefined
                                    }
                                    helperText={t("quick.setup.targetOptional")}
                                />

                            )}
                        />

                         <View className="py-2">
                          <FormDivider variant="section" />
                         </View>


                        <Controller
                          control={control}
                          name="currency"
                          render={({ field: { value, onChange } }) => (
                          <CurrencyPicker
                            label={t("common.currency")}
                            value={value}
                            onValueChange={onChange}
                            helperText={t("quick.setup.currencyDescription")}
                          />
                          )}
                        />

                    </View>

                </View>


                {/* ================================= */}
                {/* SUBMIT */}
                {/* ================================= */}

                <View className="pt-2">
                    <Button
                        fullWidth
                        size="lg"
                        disabled={isSubmitting}
                        onPress={handleSubmit(onSubmit)}
                    >
                        {t("quick.setup.start")}
                    </Button>
                </View>

            </View>

        </AppScreen>
    );
}

