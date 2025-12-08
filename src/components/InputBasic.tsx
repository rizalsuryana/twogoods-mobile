import {
  View,
  Text,
  InputModeOptions,
  TextInput,
  TextInputProps,
} from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

interface InputProps extends TextInputProps {
  name: string;
  icon?: keyof typeof Ionicons.glyphMap;
  placeholder?: string;
  typeInput?: InputModeOptions;
  value: string;
  onChangeText?: (text: string) => void;
  className: string;
}

export default function InputBasic({
  name,
  icon,
  placeholder,
  typeInput,
  onChangeText,
  value,
  className,
  ...props
}: InputProps) {
  return (
    <View
      className={`${className} flex-row items-center px-3 border rounded-lg bg-white border-primary-border`}
      style={{
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 1 },
        elevation: 1,
      }}
    >
      <Ionicons
        name={icon}
        size={18}
        color={"#9ca3af"}
        style={{ marginRight: 8 }}
      />
      <TextInput
        inputMode={typeInput}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#d1d5db"
        className="flex-1 text-base text-primary-textprimary"
      />
    </View>
  );
}
