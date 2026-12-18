
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FontAwesome6 } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

import {
    AppScreen,
    AppText,
    Button,
    TextField,
} from "@/components/ui";

import CurrencyPicker from "@/components/evaluation/shared/CurrencyPicker";
import EvaluationGoalSelector, {
    type EvaluationGoalOption,
} from "@/components/evaluation/shared/EvaluationGoalSelector";

import {
    calculateAdvancedEvaluationWeights,
} from "@/utils/advancedEvaluation";

import type {
    AdvancedEvaluationGoal,
    AdvancedEvaluationPreferences,
    AdvancedPersonalisationFormValues,
} from "@/types/advancedEvaluation";


interface AdvancedPersonalisationProps {
    initialPreferences: AdvancedEvaluationPreferences | null;
    onContinue: (preferences: AdvancedEvaluationPreferences) => void;
}


const decimalPattern = /^\d+(?:[.,]\d{1,2})?$/;

const advancedPersonalisationSchema = z.object({
    mainGoal: z.enum([
        "money",
        "careerGrowth",
        "satisfaction",
        "balanced",
    ]),

    currency: z.custom<AdvancedPersonalisationFormValues["currency"]>(
        (value) => typeof value === "string" && value.length > 0
    ),

    minimumHourlyEarnings: z.string()
        .trim()
        .superRefine((value, ctx) => {
            if (!value) {
                ctx.addIssue({
                    code: "custom",
                    message: "Please enter your minimum acceptable hourly earnings.",
                });
                return;
            }

            if (!decimalPattern.test(value)) {
                ctx.addIssue({
                    code: "custom",
                    message: "Please enter a valid amount.",
                });
                return;
            }

            if (Number(value.replace(",", ".")) <= 0) {
                ctx.addIssue({
                    code: "custom",
                    message: "The amount must be greater than zero.",
                });
            }
        }),
});


function SectionSeparator() {
    return (
        <View className="h-px bg-neutral-200 dark:bg-neutral-700" />
    );
}


export default function AdvancedPersonalisation({
    initialPreferences,
    onContinue,
}: AdvancedPersonalisationProps) {

    const { t } = useTranslation("evaluation");

    const {
        control,
        watch,
        setValue,
        handleSubmit,
    } = useForm<AdvancedPersonalisationFormValues>({
        resolver: zodResolver(advancedPersonalisationSchema),
        defaultValues: {
            mainGoal: initialPreferences?.mainGoal ?? "balanced",
            currency: initialPreferences?.currency ?? "EUR",
            minimumHourlyEarnings:
                initialPreferences?.minimumHourlyEarnings?.toString() ?? "",
        },
    });


    const selectedGoal = watch("mainGoal");


    const goalOptions: EvaluationGoalOption<AdvancedEvaluationGoal>[] = [
        {
            value: "money",
            title: t("advanced.setup.goals.money"),
            icon: (
                <FontAwesome6
                    name="coins"
                    size={20}
                    color="#22C55E"
                />
            ),
        },
        {
            value: "careerGrowth",
            title: t("advanced.setup.goals.careerGrowth"),
            icon: (
                <FontAwesome6
                    name="chart-line"
                    size={20}
                    color="#60A5FA"
                />
            ),
        },
        {
            value: "satisfaction",
            title: t("advanced.setup.goals.satisfaction"),
            icon: (
                <FontAwesome6
                    name="heart"
                    size={20}
                    color="#F472B6"
                />
            ),
        },
    ];


    const balancedOption: EvaluationGoalOption<AdvancedEvaluationGoal> = {
        value: "balanced",
        title: t("advanced.setup.goals.balanced"),
        description: t("advanced.setup.goals.balancedDescription"),
        icon: (
            <FontAwesome6
                name="scale-balanced"
                size={20}
                color="#A78BFA"
            />
        ),
    };


    const onSubmit = (values: AdvancedPersonalisationFormValues) => {
    const target = values.minimumHourlyEarnings.trim();

    const preferences: AdvancedEvaluationPreferences = {
        mainGoal: values.mainGoal,
        currency: values.currency,
        minimumHourlyEarnings: Number(target.replace(",", ".")),
        weights: calculateAdvancedEvaluationWeights(values.mainGoal),
    };

    onContinue(preferences);
    };


    return (
        <AppScreen scrollable>
            <View className="gap-5 px-4 pt-4 pb-12">

                {/* INTRODUCTION */}

                <View className="gap-2">
                    <AppText variant="h1">
                        {t("advanced.setup.title")}
                    </AppText>

                    <AppText color="muted">
                        {t("advanced.setup.description")}
                    </AppText>
                </View>


                <SectionSeparator />


                {/* MAIN PRIORITY */}

                <EvaluationGoalSelector
                    title={t("advanced.setup.priorityTitle")}
                    priorityLabel={t("advanced.setup.priorityDescription")}
                    selectedGoal={selectedGoal}
                    onSelect={(goal) =>
                        setValue("mainGoal", goal, {
                            shouldDirty: true,
                            shouldValidate: true,
                        })
                    }
                    featuredOption={balancedOption}
                    options={goalOptions}
                />


                <SectionSeparator />


                {/* CURRENCY */}

                <Controller
                    control={control}
                    name="currency"
                    render={({ field }) => (
                        <CurrencyPicker
                            label={t("advanced.setup.currency")}
                            value={field.value}
                            onValueChange={field.onChange}
                        />
                    )}
                />


                <SectionSeparator />


                {/* MINIMUM HOURLY EARNINGS */}

                <Controller
                    control={control}
                    name="minimumHourlyEarnings"
                    render={({ field, fieldState }) => (
                        <TextField
                            label={t("advanced.setup.minimumHourlyEarnings")}
                            value={field.value}
                            onChangeText={field.onChange}
                            keyboardType="decimal-pad"
                            error={fieldState.error?.message}
                            helperText={t(
                                "advanced.setup.minimumHourlyEarningsDescription"
                            )}
                        />
                    )}
                />


                {/* CONTINUE */}

                <View className="pt-2">
                    <Button onPress={handleSubmit(onSubmit)}>
                        {t("advanced.setup.start")}
                    </Button>
                </View>

            </View>
        </AppScreen>
    );
}
