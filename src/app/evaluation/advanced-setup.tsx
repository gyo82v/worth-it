import { Stack, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

import AdvancedPersonalisation from "@/components/evaluation/advanced/AdvancedPersonalisation";
import { useAdvancedEvaluationFlow } from "@/providers/AdvancedEvaluationFlowProvider";

import type { AdvancedEvaluationPreferences } from "@/types/advancedEvaluation";


export default function AdvancedSetupScreen() {

    const router = useRouter();
    const { t } = useTranslation("evaluation");

    const {
        preferences,
        setPreferences,
    } = useAdvancedEvaluationFlow();


    const handleContinue = (
        nextPreferences: AdvancedEvaluationPreferences
    ) => {
        setPreferences(nextPreferences);

        router.push("/evaluation/advanced");
    };


    return (
        <>
            <Stack.Screen
                options={{
                    title: t("advanced.setup.title"),
                }}
            />

            <AdvancedPersonalisation
                initialPreferences={preferences}
                onContinue={handleContinue}
            />
        </>
    );
}