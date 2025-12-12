import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  Animated,
} from "react-native";
import React, { ComponentType, ReactNode, useRef } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Size } from "../types/utils.type";
import { IconProps } from "@expo/vector-icons/build/createIconSet";

interface ButtonIcon {
  lib: ComponentType<IconProps<any>>;
  name: string;
  color?: string;
}

interface PropsButton {
  onPress: () => void;
  buttonId?: string;
  label?: string;
  icon?: ButtonIcon;
  className: string;
  size?: Size;
  leftIcon?: ButtonIcon;
  rightIcon?: ButtonIcon;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  labelColor?: string;
  sizeIcon?: number;
  labelClass?: string;
  children?: ReactNode;
  colorIcon?: string;
}

export default function Button({
  onPress,
  label,
  icon,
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
  labelClass,
  children,
  colorIcon = "#fff",
}: PropsButton) {
  const sizeStyles = {
    sm: "py-2 px-3",
    md: "py-3 px-4",
    lg: "py-4 px-5",
  };
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      className={`${fullWidth ? "w-full" : ""} rounded-lg`}
      style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <View
          className={`flex-row items-center justify-center gap-2 rounded-lg
      ${sizeStyles[size]}
      ${className}
      ${disabled ? "opacity-50" : ""}`}
        >
          {children}
          {loading && <ActivityIndicator color={"white"} size="small" />}
          {!loading && leftIcon && (
            <leftIcon.lib
              name={leftIcon.name}
              size={sizeIcon}
              color={leftIcon.color ?? "#fff"}
            />
          )}
          {label && (
            <Text
              className={`font-semibold text-lg ${labelColor} ${labelClass}`}
            >
              {label}
            </Text>
          )}
          {icon && (
            <icon.lib
              name={icon.name}
              size={sizeIcon}
              color={icon.color ?? colorIcon}
            />
          )}

          {!loading && rightIcon && (
            <rightIcon.lib
              name={rightIcon.name}
              size={sizeIcon}
              color={rightIcon.color ?? "#fff"}
            />
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
}
