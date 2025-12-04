import { View, Text, TextInputProps, TextInput, Pressable } from "react-native";
import React, { useState } from "react";
import {
  Controller,
  Control,
  FieldErrors,
  RegisterOptions,
} from "react-hook-form";

import { Ionicons } from "@expo/vector-icons";

interface InputPassProps extends TextInputProps {
  label: string;
  name: string;
  icon?: keyof typeof Ionicons.glyphMap;
  placeholder?: string;
  control: Control<any>;
  rules?: RegisterOptions;
  errors: FieldErrors;
  clearErrors: (name?: string | string[]) => void;
}

export default function Input({
  label,
  name,
  icon = "lock-closed-outline",
  placeholder,
  control,
  rules,
  errors,
  clearErrors,
  secureTextEntry,
  ...propsOther
}: InputPassProps) {
  const hasError = !!errors[name];
  const [showPass, setShowPass] = useState(false);

  return (
    <View>
      <Text className="mb-1 text-sm font-medium text-primary-textprimary">
        {label}
      </Text>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, value } }) => (
          <View
            className={`flex-row items-center pb-2 border-b ${
              hasError ? "border-red-500" : "border-primary-border"
            }`}
          >
            <Ionicons
              name={icon}
              size={18}
              color={hasError ? "#ef4444" : "#e5e7eb"}
              style={{ marginRight: 8 }}
            />
            <TextInput
              value={value}
              onChangeText={(val) => {
                onChange(val);
                clearErrors(name);
              }}
              placeholder={placeholder}
              placeholderTextColor="#d1d5db"
              className="flex-1 text-base text-primary-textprimary"
              secureTextEntry={!showPass}
              {...propsOther}
            />

            <Pressable onPress={() => setShowPass((prev) => !prev)}>
              <Ionicons
                name={showPass ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#6b7280"
              />
            </Pressable>
          </View>
        )}
      />
      {hasError && (
        <Text className="mt-1 text-xs text-red-500">
          {errors[name]?.message as string}
        </Text>
      )}
    </View>
  );
}
