
import { useState } from "react";
import { Pressable, View } from "react-native";
import { useFieldArray, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FontAwesome6, MaterialCommunityIcons } from "@expo/vector-icons";
import { AppText, TextField } from "@/components/ui";
import FieldRequirement from "@/components/evaluation/shared/FieldRequirement";
import { useTheme } from "@/theme";

import type {
    AdvancedEvaluationFormValues,
    AdvancedFactorImpact,
} from "@/types/advancedEvaluation";

import { ImpactSelector } from "./AdditionalFactorFields";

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
    const requiredLabel = t(
    "advanced.common.fieldRequirement.required",
    { defaultValue: "Required" }
);

const optionalLabel = t(
    "advanced.common.fieldRequirement.optional",
    { defaultValue: "Optional" }
);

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

    <View key={factor.fieldKey}>

        {index > 0 && (
            <View
                className="h-px my-2"
                style={{
                    backgroundColor: theme.divider,
                }}
            />
        )}

        <View className="flex-row items-start gap-3 py-1">

            <View className="flex-1 gap-1">

                <View className="flex-row items-center gap-2">

                    <MaterialCommunityIcons
                        name={
                            factor.impact === "positive"
                                ? "thumb-up-outline"
                                : "thumb-down-outline"
                        }
                        size={18}
                        color={
                            factor.impact === "positive"
                                ? theme.success
                                : theme.warning
                        }
                    />

                    <AppText variant="label">
                        {factor.name}
                    </AppText>

                </View>

                {factor.description ? (
                    <AppText
                        variant="caption"
                        color="muted"
                    >
                        {factor.description}
                    </AppText>
                ) : null}

            </View>

            <View className="flex-row items-center gap-3">

                <Pressable
                    onPress={() => openEditEditor(index)}
                    accessibilityRole="button"
                    accessibilityLabel={`${t("advanced.additionalFactors.custom.edit", {
                        defaultValue: "Edit",
                    })}: ${factor.name}`}
                    className="h-9 w-9 items-center justify-center"
                >
                    <FontAwesome6
                        name="pen"
                        size={15}
                        color={theme.muted}
                    />
                </Pressable>

                <Pressable
                    onPress={() => customFactors.remove(index)}
                    accessibilityRole="button"
                    accessibilityLabel={`${t("advanced.additionalFactors.custom.remove", {
                        defaultValue: "Remove",
                    })}: ${factor.name}`}
                    className="h-9 w-9 items-center justify-center"
                >
                    <FontAwesome6
                        name="trash"
                        size={15}
                        color={theme.error}
                    />
                </Pressable>

            </View>

        </View>

    </View>

))}

            {/* EDITOR */}

{editorOpen && (

    <View
        className="gap-4 rounded-xl border p-3"
        style={{
            borderColor: theme.border,
            backgroundColor: theme.surfaceSecondary,
        }}
    >

        {/* EDITOR HEADER */}

        <View className="flex-row items-center justify-between">

            <AppText variant="label">
                {editingIndex !== null
                    ? t("advanced.additionalFactors.custom.edit", {
                        defaultValue: "Edit factor",
                    })
                    : t("advanced.additionalFactors.custom.add", {
                        defaultValue: "Add factor",
                    })}
            </AppText>

            <Pressable
                onPress={resetEditor}
                accessibilityRole="button"
                accessibilityLabel={t(
                    "advanced.additionalFactors.custom.cancel",
                    { defaultValue: "Cancel" }
                )}
                className="min-h-9 min-w-9 flex-row items-center justify-center gap-1"
            >
                <FontAwesome6
                    name="xmark"
                    size={14}
                    color={theme.muted}
                />

                <AppText variant="caption" color="muted">
                    {t("advanced.additionalFactors.custom.cancel")}
                </AppText>
            </Pressable>

        </View>


        {/* FACTOR NAME */}

        <TextField
            label={t("advanced.additionalFactors.custom.name")}
            labelAccessory={
                <FieldRequirement
                    type="required"
                    label={requiredLabel}
                />
            }
            value={name}
            onChangeText={setName}
            placeholder={t("advanced.additionalFactors.custom.namePlaceholder")}
        />


        {/* DESCRIPTION */}

        <TextField
            label={t("advanced.additionalFactors.custom.description")}
            labelAccessory={
                <FieldRequirement
                    type="optional"
                    label={optionalLabel}
                />
            }
            value={description}
            onChangeText={setDescription}
            placeholder={t("advanced.additionalFactors.custom.descriptionPlaceholder")}
            multiline
        />


        {/* IMPACT */}

        <ImpactSelector
            label={t("advanced.additionalFactors.impactLabel")}
            requiredLabel={requiredLabel}
            value={impact}
            onChange={setImpact}
        />


        {/* ACTIONS */}

        <View className="flex-row items-center gap-3">

            <Pressable
                onPress={saveFactor}
                disabled={!name.trim() || !impact}
                accessibilityRole="button"
                className="min-h-11 flex-1 items-center justify-center rounded-lg px-4"
                style={{
                    backgroundColor: theme.primary,
                    opacity: !name.trim() || !impact ? 0.5 : 1,
                }}
            >
                <AppText
                    variant="label"
                    color="onPrimary"
                >
                    {t("advanced.additionalFactors.custom.save")}
                </AppText>
            </Pressable>

            <Pressable
                onPress={resetEditor}
                accessibilityRole="button"
                className="min-h-11 items-center justify-center rounded-lg px-3"
                style={{
                    backgroundColor: theme.surface,
                }}
            >
                <AppText
                    variant="label"
                    color="muted"
                >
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
        className="flex-row items-center gap-2 self-start rounded-lg border px-3 py-2"
        style={{
            borderColor: theme.divider,
            backgroundColor: theme.surfaceSecondary,
        }}
    >
        <FontAwesome6
            name="plus"
            size={14}
            color={theme.primary}
        />

        <AppText color="primary" variant="label">
            {t("advanced.additionalFactors.custom.add")}
        </AppText>
    </Pressable>
)}
        </View>
    );
}
