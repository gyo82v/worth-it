import { useMemo, useState } from "react";

import {
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    TextInput,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";

import {
    CURRENCIES,
    type CurrencyCode,
} from "@/data/currencies";

interface CurrencyPickerProps {
    label: string;
    value: CurrencyCode;
    onValueChange: (value: CurrencyCode) => void;
    helperText?: string;
}

export default function CurrencyPicker({
    label,
    value,
    onValueChange,
    helperText,
}: CurrencyPickerProps) {

    const { theme } = useTheme();
    const { t } = useTranslation("evaluation");

    const [visible, setVisible] = useState(false);
    const [search, setSearch] = useState("");

    const selectedCurrency = CURRENCIES.find(
        (currency) => currency.code === value
    ) ?? CURRENCIES[0];

    const filteredCurrencies = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return CURRENCIES;

        return CURRENCIES.filter((currency) => {
            const searchableText = [
                currency.code,
                currency.name,
                currency.symbol,
            ].join(" ").toLowerCase();

            return searchableText.includes(query);
        });
    }, [search]);

    function closePicker() {
        setVisible(false);
        setSearch("");
    }

    function handleSelection(currency: CurrencyCode) {
        onValueChange(currency);
        closePicker();
    }

    return (
        <View className="gap-1.5">

            {/* FIELD LABEL */}

            <AppText variant="label">
                {label}
            </AppText>


            {/* SELECTED CURRENCY */}

            <Pressable
                onPress={() => setVisible(true)}
                accessibilityRole="button"
                accessibilityLabel={`${label}: ${selectedCurrency.code}, ${selectedCurrency.name}`}
                className="min-h-14 flex-row items-center justify-between rounded-lg border px-3"
                style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                }}
            >
                <View className="flex-row items-center gap-3">

                    <AppText variant="title">
                        {selectedCurrency.symbol}
                    </AppText>

                    <View className="gap-0">
                        <AppText variant="label">
                            {selectedCurrency.code}
                        </AppText>

                        <AppText
                            variant="caption"
                            color="muted"
                        >
                            {selectedCurrency.name}
                        </AppText>
                    </View>

                </View>

                <Ionicons
                    name="chevron-down"
                    size={20}
                    color={theme.muted}
                />

            </Pressable>


            {/* HELPER TEXT */}

            {helperText && (
                <AppText
                    variant="caption"
                    color="muted"
                >
                    {helperText}
                </AppText>
            )}


            {/* CURRENCY MODAL */}

            <Modal
                visible={visible}
                transparent
                animationType="slide"
                statusBarTranslucent
                onRequestClose={closePicker}
            >
                <View
                    className="flex-1 justify-end"
                    style={{
                        backgroundColor: "rgba(0,0,0,0.45)",
                    }}
                >

                    {/* BACKDROP */}

                    <Pressable
                        onPress={closePicker}
                        accessibilityLabel={t("common.close")}
                        style={{
                            position: "absolute",
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                        }}
                    />


                    <KeyboardAvoidingView
                        behavior={Platform.OS === "ios" ? "padding" : undefined}
                        style={{
                            width: "100%",
                            maxWidth: 560,
                            alignSelf: "center",
                        }}
                    >

                        <View
                            className="rounded-t-3xl px-6 pt-6"
                            style={{
                                height: "82%",
                                maxHeight: 680,
                                backgroundColor: theme.surface,
                                borderTopLeftRadius: 24,
                                borderTopRightRadius: 24,
                                paddingBottom: Platform.OS === "ios" ? 32 : 20,
                            }}
                        >

                            {/* MODAL HEADER */}

                            <View className="flex-row items-center justify-between mb-4">

                                <AppText variant="h2">
                                    {t("common.chooseCurrency")}
                                </AppText>

                                <Pressable
                                    onPress={closePicker}
                                    accessibilityRole="button"
                                    accessibilityLabel={t("common.close")}
                                    hitSlop={10}
                                >
                                    <Ionicons
                                        name="close"
                                        size={24}
                                        color={theme.muted}
                                    />
                                </Pressable>

                            </View>


                            {/* SEARCH */}

                            <View
                                className="flex-row items-center gap-2 rounded-lg border px-3 mb-3"
                                style={{
                                    minHeight: 48,
                                    borderColor: theme.border,
                                    backgroundColor: theme.surfaceSecondary,
                                }}
                            >
                                <Ionicons
                                    name="search"
                                    size={20}
                                    color={theme.muted}
                                />

                                <TextInput
                                    value={search}
                                    onChangeText={setSearch}
                                    placeholder={t("common.searchCurrency")}
                                    placeholderTextColor={theme.muted}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    returnKeyType="search"
                                    style={{
                                        flex: 1,
                                        minHeight: 44,
                                        color: theme.foreground,
                                        fontSize: 14,
                                    }}
                                    accessibilityLabel={t("common.searchCurrency")}
                                />

                                {search.length > 0 && (
                                    <Pressable
                                        onPress={() => setSearch("")}
                                        hitSlop={8}
                                        accessibilityLabel={t("common.clearSearch")}
                                    >
                                        <Ionicons
                                            name="close-circle"
                                            size={19}
                                            color={theme.muted}
                                        />
                                    </Pressable>
                                )}

                            </View>


                            {/* CURRENCY LIST */}

                            <FlatList
                                style={{ flex: 1 }}
                                data={filteredCurrencies}
                                keyExtractor={(item) => item.code}
                                keyboardShouldPersistTaps="handled"
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={{
                                    paddingBottom: 12,
                                    flexGrow: filteredCurrencies.length === 0 ? 1 : undefined,
                                }}
                                ItemSeparatorComponent={() => (
                                    <View
                                        style={{
                                            height: 1,
                                            backgroundColor: theme.border,
                                            opacity: 0.5,
                                        }}
                                    />
                                )}
                                renderItem={({ item }) => {

                                    const selected = item.code === value;

                                    return (
                                        <Pressable
                                            onPress={() => handleSelection(item.code)}
                                            accessibilityRole="radio"
                                            accessibilityState={{
                                                checked: selected,
                                            }}
                                            className="flex-row items-center gap-3 py-3 px-2"
                                            style={{
                                                backgroundColor: selected
                                                    ? theme.surfaceSecondary
                                                    : "transparent",
                                            }}
                                        >

                                            <View className="w-10 items-center">
                                                <AppText variant="title">
                                                    {item.symbol}
                                                </AppText>
                                            </View>

                                            <View className="flex-1 gap-0.5">

                                                <AppText variant="label">
                                                    {item.code}
                                                </AppText>

                                                <AppText
                                                    variant="caption"
                                                    color="muted"
                                                >
                                                    {item.name}
                                                </AppText>

                                            </View>

                                            {selected && (
                                                <Ionicons
                                                    name="checkmark-circle"
                                                    size={21}
                                                    color={theme.primary}
                                                />
                                            )}

                                        </Pressable>
                                    );
                                }}
                                ListEmptyComponent={
                                    <View className="flex-1 items-center justify-center py-8">
                                        <AppText color="muted">
                                            {t("common.noCurrenciesFound")}
                                        </AppText>
                                    </View>
                                }
                            />

                        </View>

                    </KeyboardAvoidingView>

                </View>

            </Modal>

        </View>
    );
}