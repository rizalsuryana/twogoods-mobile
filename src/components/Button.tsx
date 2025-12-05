import { View, Text, Pressable, ActivityIndicator } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Size } from "../types/utils.type";

interface PropsButton {
  onPress: () => void;
  buttonId?: string;
  label: string;
  className: string;
  size?: Size;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  labelColor?: string;
  sizeIcon?: number;
}

export default function Button({
  onPress,
  label,
  buttonId,
  size = "md",
  className,
  disabled = false,
  fullWidth,
  loading,
  leftIcon,
  rightIcon,
  labelColor = "text-white",
  sizeIcon = 18,
}: PropsButton) {
  const sizeStyles = {
    sm: "py-2 px-3",
    md: "py-3 px-4",
    lg: "py-4 px-5",
  };

  return (
    <Pressable
      onPress={() => onPress()}
      className={`${fullWidth ? "w-full" : ""} rounded-lg`}
      style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}
    >
      <View
        className={`flex-row items-center justify-center gap-2 rounded-lg
      ${sizeStyles[size]}
      ${className}
      ${disabled ? "opacity-50" : ""}`}
      >
        {loading && <ActivityIndicator color={"white"} size="small" />}
        {!loading && leftIcon && (
          <Ionicons name={leftIcon} size={sizeIcon} color="#fff" />
        )}

        <Text className={`font-semibold text-lg ${labelColor}`}>{label}</Text>

        {!loading && rightIcon && (
          <Ionicons name={rightIcon} size={sizeIcon} color="#fff" />
        )}
      </View>
    </Pressable>
  );
}
