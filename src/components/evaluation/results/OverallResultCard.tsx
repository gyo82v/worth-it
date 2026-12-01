import { View } from "react-native";

import { useTranslation } from "react-i18next";

import {
    AppText,
    Card,
} from "@/components/ui";

interface OverallResultCardProps {
    score: number | null;
    verdictLabel: string | null;
    unavailableReason: string | null;
}

export function OverallResultCard({
    score,
    verdictLabel,
    unavailableReason,
}: OverallResultCardProps) {

    const { t } = useTranslation("evaluation");

    return (
        <Card variant="outlined">

            <View className="items-center gap-2 py-2">

                <AppText color="muted">
                    {t("quick.results.overall.title")}
                </AppText>

                {score !== null && (
                    <AppText variant="display" color="primary">
                        {Math.round(score)}
                        <AppText variant="title" color="muted">
                            {" "} / 100
                        </AppText>
                    </AppText>
                )}

                {verdictLabel && (
                    <AppText variant="h2">
                        {verdictLabel}
                    </AppText>
                )}

                {score === null && unavailableReason && (
                    <AppText variant="bodySmall" color="muted">
                        {unavailableReason}
                    </AppText>
                )}

            </View>

        </Card>
    );
}