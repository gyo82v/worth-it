import { Switch, View } from "react-native";

import {
    AppText,
    Button,
    Card,
} from "@/components/ui";

import { useTheme } from "@/theme";


export interface EvaluationResultActionsProps {
    title: string;
    description?: string;

    includeFinancialDetails: boolean;
    onIncludeFinancialDetailsChange: (value: boolean) => void;

    financialDetailsLabel: string;
    financialDetailsDescription?: string;

    onShare: () => void | Promise<void>;
    onSave: () => void | Promise<void>;
    onFinish: () => void;

    shareLabel: string;
    saveLabel: string;
    finishLabel: string;

    shareFeedback?: string;
}


export default function EvaluationResultActions({
    title,
    description,

    includeFinancialDetails,
    onIncludeFinancialDetailsChange,

    financialDetailsLabel,
    financialDetailsDescription,

    onShare,
    onSave,
    onFinish,

    shareLabel,
    saveLabel,
    finishLabel,

    shareFeedback = "",
}: EvaluationResultActionsProps) {

    const { theme } = useTheme();

    return (
        <Card variant="outlined">

            <View className="gap-4">

                {/* HEADER */}

                <View className="gap-1">

                    <AppText variant="title">
                        {title}
                    </AppText>

                    {description && (
                        <AppText
                            variant="bodySmall"
                            color="muted"
                        >
                            {description}
                        </AppText>
                    )}

                </View>


                {/* FINANCIAL DETAILS OPTION */}

                <View className="flex-row items-center gap-3">

                    <View className="flex-1 gap-1">

                        <AppText variant="label">
                            {financialDetailsLabel}
                        </AppText>

                        {financialDetailsDescription && (
                            <AppText
                                variant="caption"
                                color="muted"
                            >
                                {financialDetailsDescription}
                            </AppText>
                        )}

                    </View>

                    <Switch
                        value={includeFinancialDetails}
                        onValueChange={onIncludeFinancialDetailsChange}
                        accessibilityRole="switch"
                        accessibilityLabel={financialDetailsLabel}
                        trackColor={{
                            false: theme.border,
                            true: theme.primary,
                        }}
                        thumbColor={theme.surface}
                    />

                </View>


                {/* SHARE */}

                <View className="gap-2">

                    <Button
                        fullWidth
                        onPress={onShare}
                    >
                        {shareLabel}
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


                {/* SAVE */}

                <Button
                    variant="outline"
                    fullWidth
                    onPress={onSave}
                >
                    {saveLabel}
                </Button>


                {/* FINISH */}

                <Button
                    variant="ghost"
                    fullWidth
                    onPress={onFinish}
                >
                    {finishLabel}
                </Button>

            </View>

        </Card>
    );
}