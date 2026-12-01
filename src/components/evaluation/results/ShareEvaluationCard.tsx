import { Switch, View } from "react-native";

import { useTranslation } from "react-i18next";

import {
    AppText,
    Button,
    Card,
} from "@/components/ui";

import { useTheme } from "@/theme";

interface ShareEvaluationCardProps {
    includeHourlyEarnings: boolean;
    onIncludeHourlyEarningsChange: (value: boolean) => void;
    onShare: () => void | Promise<void>;
    shareFeedback: string;
}

export function ShareEvaluationCard({
    includeHourlyEarnings,
    onIncludeHourlyEarningsChange,
    onShare,
    shareFeedback,
}: ShareEvaluationCardProps) {

    const { t } = useTranslation("evaluation");

    const { theme } = useTheme();

    return (
        <Card variant="outlined">

            <View className="gap-3">

                <View className="gap-1">

                    <AppText variant="title">
                        {t("quick.results.share.title")}
                    </AppText>

                    <AppText
                        variant="bodySmall"
                        color="muted"
                    >
                        {t("quick.results.share.description")}
                    </AppText>

                </View>


                <View className="flex-row items-center gap-3">

                    <View className="flex-1 gap-1">

                        <AppText variant="label">
                            {t("quick.results.share.includeHourlyEarnings")}
                        </AppText>

                        <AppText
                            variant="caption"
                            color="muted"
                        >
                            {t("quick.results.share.privacyNote")}
                        </AppText>

                    </View>

                    <Switch
                        value={includeHourlyEarnings}
                        onValueChange={onIncludeHourlyEarningsChange}
                        trackColor={{
                            false: theme.border,
                            true: theme.primary,
                        }}
                        thumbColor={theme.surface}
                    />

                </View>


                <Button
                    fullWidth
                    onPress={onShare}
                >
                    {t("quick.results.share.button")}
                </Button>


                {shareFeedback !== "" && (
                    <AppText
                        variant="caption"
                        color="muted"
                        align="center"
                    >
                        {shareFeedback}
                    </AppText>
                )}

            </View>

        </Card>
    );
}