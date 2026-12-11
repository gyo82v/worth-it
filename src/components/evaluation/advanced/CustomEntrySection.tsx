
import { useState } from "react";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppText, TextField } from "@/components/ui";
import { useTheme } from "@/theme";


export interface CustomEntry {
    id: string;
    name: string;
    value: string;
}


type CustomEntryDraft = Omit<CustomEntry, "id">;


interface CustomEntrySectionProps {
    entries: CustomEntry[];

    addLabel: string;
    saveLabel: string;
    cancelLabel: string;
    editLabel: string;
    removeLabel: string;

    nameLabel: string;
    namePlaceholder: string;

    valueLabel: string;
    valuePlaceholder: string;
    valueSuffix?: string;

    requiredError: string;
    invalidAmountError: string;

    onAdd: (entry: CustomEntryDraft) => void;
    onUpdate: (id: string, entry: CustomEntryDraft) => void;
    onRemove: (id: string) => void;
}


const DECIMAL_PATTERN = /^\d+(?:[.,]\d{1,2})?$/;


export default function CustomEntrySection({
    entries,
    addLabel,
    saveLabel,
    cancelLabel,
    editLabel,
    removeLabel,
    nameLabel,
    namePlaceholder,
    valueLabel,
    valuePlaceholder,
    valueSuffix,
    requiredError,
    invalidAmountError,
    onAdd,
    onUpdate,
    onRemove,
}: CustomEntrySectionProps) {

    const { theme } = useTheme();

    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [name, setName] = useState("");
    const [value, setValue] = useState("");

    const [nameError, setNameError] = useState(false);
    const [valueError, setValueError] = useState(false);


    // ========================================
    // EDITOR HELPERS
    // ========================================

    function resetEditor() {
        setIsEditorOpen(false);
        setEditingId(null);
        setName("");
        setValue("");
        setNameError(false);
        setValueError(false);
    }


    function openNewEntry() {
        setEditingId(null);
        setName("");
        setValue("");
        setNameError(false);
        setValueError(false);
        setIsEditorOpen(true);
    }


    function openEditEntry(entry: CustomEntry) {
        setEditingId(entry.id);
        setName(entry.name);
        setValue(entry.value);
        setNameError(false);
        setValueError(false);
        setIsEditorOpen(true);
    }


    function handleSave() {
        const trimmedName = name.trim();
        const trimmedValue = value.trim();

        const hasNameError = !trimmedName;
        const hasValueError = !DECIMAL_PATTERN.test(trimmedValue);

        setNameError(hasNameError);
        setValueError(hasValueError);

        if (hasNameError || hasValueError) {
            return;
        }

        const entry = {
            name: trimmedName,
            value: trimmedValue,
        };

        if (editingId !== null) {
            onUpdate(editingId, entry);
        } else {
            onAdd(entry);
        }

        resetEditor();
    }


    function handleRemove(id: string) {
        onRemove(id);

        if (editingId === id) {
            resetEditor();
        }
    }


    // ========================================
    // RENDER
    // ========================================

    return (
        <View className="gap-2">

            {/* SAVED ENTRIES */}

            {entries.map((entry) => (

                <View
                    key={entry.id}
                    className="flex-row items-center gap-2 rounded-lg border p-3"
                    style={{
                        borderColor: theme.border,
                        backgroundColor: theme.surfaceSecondary,
                    }}
                >

                    <Pressable
                        onPress={() => openEditEntry(entry)}
                        accessibilityRole="button"
                        accessibilityLabel={`${editLabel}: ${entry.name}`}
                        className="flex-1 flex-row items-center gap-3"
                    >
                        <View className="flex-1 gap-1">
                            <AppText variant="label">
                                {entry.name}
                            </AppText>

                            <AppText variant="caption" color="muted">
                                {entry.value}
                                {valueSuffix ? ` ${valueSuffix}` : ""}
                            </AppText>
                        </View>

                        <Ionicons
                            name="pencil-outline"
                            size={17}
                            color={theme.muted}
                        />
                    </Pressable>


                    <Pressable
                        onPress={() => handleRemove(entry.id)}
                        accessibilityRole="button"
                        accessibilityLabel={`${removeLabel}: ${entry.name}`}
                        className="min-h-9 min-w-9 items-center justify-center"
                    >
                        <Ionicons
                            name="trash-outline"
                            size={17}
                            color="#D97706"
                        />
                    </Pressable>

                </View>

            ))}


            {/* ADD ENTRY BUTTON */}

            {!isEditorOpen && (

                <Pressable
                    onPress={openNewEntry}
                    accessibilityRole="button"
                    className="flex-row items-center gap-2 self-start py-2"
                >
                    <Ionicons
                        name="add-circle-outline"
                        size={19}
                        color={theme.primary}
                    />

                    <AppText variant="label" color="primary">
                        {addLabel}
                    </AppText>
                </Pressable>

            )}


            {/* EXPANDABLE EDITOR */}

            {isEditorOpen && (

                <View
                    className="gap-3 rounded-xl border p-3"
                    style={{
                        borderColor: theme.border,
                        backgroundColor: theme.surface,
                    }}
                >

                    <View className="flex-row items-center justify-between">

                        <AppText variant="label">
                            {editingId !== null ? editLabel : addLabel}
                        </AppText>

                        <Pressable
                            onPress={resetEditor}
                            accessibilityRole="button"
                            accessibilityLabel={cancelLabel}
                            className="min-h-9 min-w-9 flex-row items-center justify-center gap-1"
                        >
                            <Ionicons
                                name="close"
                                size={17}
                                color={theme.muted}
                            />

                            <AppText variant="caption" color="muted">
                                {cancelLabel}
                            </AppText>
                        </Pressable>

                    </View>


                    <TextField
                        label={nameLabel}
                        value={name}
                        onChangeText={(text) => {
                            setName(text);
                            setNameError(false);
                        }}
                        placeholder={namePlaceholder}
                        error={nameError ? requiredError : undefined}
                    />


                    <TextField
                        label={valueLabel}
                        value={value}
                        onChangeText={(text) => {
                            setValue(text);
                            setValueError(false);
                        }}
                        placeholder={valuePlaceholder}
                        keyboardType="decimal-pad"
                        error={
                            valueError
                                ? value.trim()
                                    ? invalidAmountError
                                    : requiredError
                                : undefined
                        }
                    />


                    <Pressable
                        onPress={handleSave}
                        accessibilityRole="button"
                        className="min-h-11 items-center justify-center rounded-lg border px-4"
                        style={{
                            borderColor: theme.primary,
                            backgroundColor: theme.surfaceSecondary,
                        }}
                    >
                        <AppText
                            variant="label"
                            color="primary"
                        >
                            {saveLabel}
                        </AppText>
                    </Pressable>

                </View>

            )}

        </View>
    );
}
