import {
  Pressable,
  StyleProp,
  View,
  ViewStyle,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTheme } from "@/theme";


export type ThumbsSelectorValue =
  | "positive"
  | "negative"
  | null;

export type ThumbsSelectorOption =
  Exclude<ThumbsSelectorValue, null>;

export type ThumbsSelectorSize =
  | "sm"
  | "md"
  | "lg";


interface OptionColors {
  foreground: string;
  background: string;
}

export interface ThumbsSelectorColors {
  positive?: Partial<OptionColors>;
  negative?: Partial<OptionColors>;
}


export interface ThumbsSelectorProps {
  value: ThumbsSelectorValue;

  onChange: (value: ThumbsSelectorOption) => void;

  colors?: ThumbsSelectorColors;

  size?: ThumbsSelectorSize;

  disabled?: boolean;

  style?: StyleProp<ViewStyle>;

  labels?: {
    positive?: string;
    negative?: string;
  };
}


const SIZE_CONFIG = {
  sm: {
    button: 40,
    icon: 20,
  },
  md: {
    button: 48,
    icon: 23,
  },
  lg: {
    button: 56,
    icon: 27,
  },
};


export default function ThumbsSelector({
  value,
  onChange,
  colors,
  size = "md",
  disabled = false,
  style,
  labels,
}: ThumbsSelectorProps) {

  const { theme } = useTheme();

  const dimensions = SIZE_CONFIG[size];

  const optionColors = {
    positive: {
      foreground:
        colors?.positive?.foreground ?? "#16A34A",
      background:
        colors?.positive?.background ??
        "rgba(22, 163, 74, 0.12)",
    },
    negative: {
      foreground:
        colors?.negative?.foreground ?? "#DC2626",
      background:
        colors?.negative?.background ??
        "rgba(220, 38, 38, 0.12)",
    },
  };


  function renderOption(option: ThumbsSelectorOption) {
    const isSelected = value === option;

    const isPositive = option === "positive";

    const selectedColors = optionColors[option];

    const iconName = isPositive
      ? isSelected
        ? "thumb-up"
        : "thumb-up-outline"
      : isSelected
        ? "thumb-down"
        : "thumb-down-outline";

    return (
      <Pressable
        key={option}
        onPress={() => onChange(option)}
        disabled={disabled}
        accessibilityRole="radio"
        accessibilityLabel={
          labels?.[option] ??
          (isPositive ? "Positive" : "Negative")
        }
        accessibilityState={{
          checked: isSelected,
          disabled,
        }}
        style={({ pressed }) => ({
          width: dimensions.button,
          height: dimensions.button,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 12,
          borderWidth: 1,
          borderColor: isSelected
            ? selectedColors.foreground
            : theme.border,
          backgroundColor: isSelected
            ? selectedColors.background
            : "transparent",
          opacity: disabled
            ? 0.5
            : pressed
              ? 0.7
              : 1,
        })}
      >
        <MaterialCommunityIcons
          name={iconName}
          size={dimensions.icon}
          color={
            isSelected
              ? selectedColors.foreground
              : theme.foreground
          }
        />
      </Pressable>
    );
  }


  return (
    <View
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
        },
        style,
      ]}
    >
      {renderOption("positive")}
      {renderOption("negative")}
    </View>
  );
}