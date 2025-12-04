import { View, Text, Pressable, ActivityIndicator } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Size } from "../types/utils.type";

interface PropsButton {
  onPress: (id?: string) => void;
  id?: string;
  label: string;
  className: string;
  size?: Size;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

export default function Button({
  onPress,
  label,
  id,
  size = "md",
  className,
  disabled,
  fullWidth,
  loading,
  leftIcon,
  rightIcon,
}: PropsButton) {
  const sizeStyles = {
    sm: "py-2 px-3",
    md: "py-3 px-4",
    lg: "py-4 px-5",
  };

  return (
    <Pressable
      onPress={() => onPress?.(id)}
      className={`${fullWidth ? "w-full" : ""} rounded-lg`}
    >
      {({ pressed }) => (
        <View
          className={`flex-row items-center justify-center gap-2 rounded-lg
            ${sizeStyles[size]}
            ${pressed && !disabled ? "opacity-90 scale-95" : ""}
            ${disabled ? "opacity-50" : ""}`}
        >
          {loading && (
            <ActivityIndicator color={"white"} size="small" className="mr-2" />
          )}

          {!loading && leftIcon && (
            <Ionicons name={leftIcon} size={18} color={"#fff"} />
          )}

          <Text className={`font-medium text-primary-textprimary`}>
            {label}
          </Text>

          {!loading && rightIcon && (
            <Ionicons name={rightIcon} size={18} color={"#fff"} />
          )}
        </View>
      )}
    </Pressable>
  );
}
