import type { ReactNode } from "react";
import { View } from "react-native";

import {
    AppText,
    SelectableCard,
} from "@/components/ui";

import type { EvaluationGoal } from "@/types/quickEvaluation";

export interface EvaluationGoalOption {
    value: EvaluationGoal;
    title: string;
    description?: string;
    icon: ReactNode;
}

interface EvaluationGoalSelectorProps {
    title: string;
    priorityLabel: string;

    selectedGoal: EvaluationGoal;
    onSelect: (goal: EvaluationGoal) => void;

    featuredOption: EvaluationGoalOption;
    options: EvaluationGoalOption[];
}

export default function EvaluationGoalSelector({
    title,
    priorityLabel,
    selectedGoal,
    onSelect,
    featuredOption,
    options,
}: EvaluationGoalSelectorProps) {

    return (
        <View className="gap-3">

            {/* SECTION TITLE */}

            <AppText variant="h2">
                {title}
            </AppText>


            {/* BALANCED / FEATURED OPTION */}

            <SelectableCard
                layout="horizontal"
                title={featuredOption.title}
                description={featuredOption.description}
                icon={featuredOption.icon}
                selected={selectedGoal === featuredOption.value}
                onPress={() => onSelect(featuredOption.value)}
            />


            {/* OTHER PRIORITIES */}

            <View className="gap-2">

                <AppText
                    variant="caption"
                    color="muted"
                >
                    {priorityLabel}
                </AppText>

                <View className="flex-row gap-2">

                    {options.map((option) => (
                        <SelectableCard
                            key={option.value}
                            layout="vertical"
                            title={option.title}
                            icon={option.icon}
                            selected={selectedGoal === option.value}
                            onPress={() => onSelect(option.value)}
                            style={{
                                flex: 1,
                                minWidth: 0,
                            }}
                        />
                    ))}

                </View>

            </View>

        </View>
    );
}