import { View, Text, TextInputProps, TextInput } from "react-native";
import React from "react";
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

interface InputProps<T extends FieldValues> extends TextInputProps {
  label: string;
  name: FieldPath<T>;
  icon?: keyof typeof Ionicons.glyphMap;
  placeholder?: string;
  control: Control<T>;
  rules?: RegisterOptions<T>;
  errors: FieldErrors<T>;
  clearErrors: UseFormClearErrors<T>;
}

export default function Input<T extends FieldValues>({
  label,
  name,
  icon,
  placeholder,
  control,
  rules,
  errors,
  clearErrors,
  ...propsOther
}: InputProps<T>) {
  const hasError = !!errors[name];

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
            className={`flex-row items-center px-3 border ${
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
            />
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
