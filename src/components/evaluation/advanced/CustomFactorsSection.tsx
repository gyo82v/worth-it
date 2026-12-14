
import { useState } from "react";
import { Pressable, View } from "react-native";
import { useFieldArray, useFormContext } from "react-hook-form";
import { FontAwesome6 } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import { AppText, TextField } from "@/components/ui";
import { useTheme } from "@/theme";

import type {
    AdvancedEvaluationFormValues,
    AdvancedFactorImpact,
} from "@/types/advancedEvaluation";

import {
    ImpactSelector,
    type ImpactOption,
} from "./AdditionalFactorFields";

// ============================================
// COMPONENT
// ============================================

export default function CustomFactorsSection() {
    const { control } = useFormContext<AdvancedEvaluationFormValues>();
    const { t } = useTranslation("evaluation");
    const { theme } = useTheme();

    const customFactors = useFieldArray({
        control,
        name: "additionalFactors.customFactors",
        keyName: "fieldKey",
    });

    const [editorOpen, setEditorOpen] = useState(false);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [impact, setImpact] = useState<AdvancedFactorImpact | null>(null);

    const impactOptions: ImpactOption[] = [
        {
            value: "positive",
            label: t("advanced.additionalFactors.impacts.positive"),
        },
        {
            value: "negative",
            label: t("advanced.additionalFactors.impacts.negative"),
        },
    ];

    function resetEditor() {
        setName("");
        setDescription("");
        setImpact(null);
        setEditingIndex(null);
        setEditorOpen(false);
    }

    function openNewEditor() {
        resetEditor();
        setEditorOpen(true);
    }

    function openEditEditor(index: number) {
        const factor = customFactors.fields[index];

        if (!factor) return;

        setName(factor.name);
        setDescription(factor.description);
        setImpact(factor.impact);
        setEditingIndex(index);
        setEditorOpen(true);
    }

    function saveFactor() {
        const trimmedName = name.trim();

        if (!trimmedName || !impact) return;

        const factor = {
            id:
                editingIndex !== null
                    ? customFactors.fields[editingIndex].id
                    : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
            name: trimmedName,
            impact,
            description: description.trim(),
        };

        if (editingIndex !== null) {
            customFactors.update(editingIndex, factor);
        } else {
            customFactors.append(factor);
        }

        resetEditor();
    }

    return (
        <View className="gap-4">
            <View className="gap-1">
                <AppText variant="h2">
                    {t("advanced.additionalFactors.custom.title")}
                </AppText>

                <AppText variant="bodySmall" color="muted">
                    {t("advanced.additionalFactors.custom.helper")}
                </AppText>
            </View>

            {/* SAVED FACTORS */}

            {customFactors.fields.map((factor, index) => (
                <View
                    key={factor.fieldKey}
                    className="gap-2 rounded-xl border p-3"
                    style={{
                        borderColor: theme.border,
                        backgroundColor: theme.surface,
                    }}
                >
                    <View className="flex-row items-start justify-between gap-3">
                        <View className="flex-1 gap-1">
                            <AppText variant="label">
                                {factor.name}
                            </AppText>

                            {factor.description ? (
                                <AppText variant="bodySmall" color="muted">
                                    {factor.description}
                                </AppText>
                            ) : null}

                            <AppText
                                variant="caption"
                                color={factor.impact === "positive" ? "success" : "muted"}
                            >
                                {t(`advanced.additionalFactors.impacts.${factor.impact}`)}
                            </AppText>
                        </View>

                        <View className="flex-row items-center gap-3">
                            <Pressable
                                onPress={() => openEditEditor(index)}
                                accessibilityRole="button"
                            >
                                <FontAwesome6
                                    name="pen"
                                    size={14}
                                    color={theme.primary}
                                />
                            </Pressable>

                            <Pressable
                                onPress={() => customFactors.remove(index)}
                                accessibilityRole="button"
                            >
                                <FontAwesome6
                                    name="trash"
                                    size={14}
                                    color="#EF4444"
                                />
                            </Pressable>
                        </View>
                    </View>
                </View>
            ))}

            {/* EDITOR */}

            {editorOpen && (
                <View
                    className="gap-3 rounded-xl border p-3"
                    style={{
                        borderColor: theme.border,
                        backgroundColor: theme.surface,
                    }}
                >
                    <TextField
                        label={t("advanced.additionalFactors.custom.name")}
                        value={name}
                        onChangeText={setName}
                        placeholder={t("advanced.additionalFactors.custom.namePlaceholder")}
                    />

                    <TextField
                        label={t("advanced.additionalFactors.custom.description")}
                        value={description}
                        onChangeText={setDescription}
                        placeholder={t("advanced.additionalFactors.custom.descriptionPlaceholder")}
                        multiline
                    />

                    <ImpactSelector
                        label={t("advanced.additionalFactors.impactLabel")}
                        value={impact}
                        options={impactOptions}
                        onChange={setImpact}
                    />

                    <View className="flex-row items-center gap-3">
                        <Pressable
                            onPress={saveFactor}
                            disabled={!name.trim() || !impact}
                            accessibilityRole="button"
                            className="rounded-lg px-4 py-2"
                            style={{
                                backgroundColor: theme.primary,
                                opacity: !name.trim() || !impact ? 0.5 : 1,
                            }}
                        >
                            <AppText  variant="bodySmall">
                                {t("advanced.additionalFactors.custom.save")}
                            </AppText>
                        </Pressable>

                        <Pressable
                            onPress={resetEditor}
                            accessibilityRole="button"
                            className="px-2 py-2"
                        >
                            <AppText color="muted" variant="bodySmall">
                                {t("advanced.additionalFactors.custom.cancel")}
                            </AppText>
                        </Pressable>
                    </View>
                </View>
            )}

            {/* ADD BUTTON */}

            {!editorOpen && (
                <Pressable
                    onPress={openNewEditor}
                    accessibilityRole="button"
                    className="flex-row items-center gap-2 self-start py-2"
                >
                    <FontAwesome6
                        name="plus"
                        size={14}
                        color={theme.primary}
                    />

                    <AppText color="primary" variant="title">
                        {t("advanced.additionalFactors.custom.add")}
                    </AppText>
                </Pressable>
            )}
        </View>
    );
}
