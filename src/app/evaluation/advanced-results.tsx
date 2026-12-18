
import { Stack } from "expo-router";
import { useTranslation } from "react-i18next";

import AdvancedResults from "@/components/evaluation/advanced/AdvancedResults";


export default function AdvancedResultsScreen() {

    const { t } = useTranslation("evaluation");

    return (
        <>
            <Stack.Screen
                options={{
                    title: t("advanced.results.title"),
                }}
            />

            <AdvancedResults />
        </>
    );
}
