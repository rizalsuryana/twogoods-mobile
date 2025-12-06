import { View, Text, TextInputProps, TextInput, Pressable } from "react-native";
import React, { useState } from "react";
import {
  Controller,
  Control,
  FieldErrors,
  RegisterOptions,
  FieldValues,
  UseFormClearErrors,
  FieldPath,
} from "react-hook-form";

import { Ionicons } from "@expo/vector-icons";

interface InputPassProps<T extends FieldValues> extends TextInputProps {
  label: string;
  name: FieldPath<T>;
  icon?: keyof typeof Ionicons.glyphMap;
  placeholder?: string;
  control: Control<T>;
  rules?: RegisterOptions<T>;
  errors: FieldErrors<T>;
  clearErrors: UseFormClearErrors<T>;
}

export default function InputPassword<T extends FieldValues>({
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
}: InputPassProps<T>) {
  const hasError = !!errors[name];
  const [showPass, setShowPass] = useState(false);

  return (
    <View>
      <Text className="mb-1 text-lg font-medium text-primary-textprimary">
        {label}
      </Text>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, value } }) => (
          <View
            className={`flex-row items-center px-3 border rounded-lg bg-white ${
              hasError ? "border-red-500" : "border-primary-border"
            }`}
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
