import React, { useState } from "react";
import { View, Text, Pressable, TextInputProps } from "react-native";
import {
  Controller,
  Control,
  FieldErrors,
  RegisterOptions,
  FieldValues,
  FieldPath,
  UseFormClearErrors,
} from "react-hook-form";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { Ionicons } from "@expo/vector-icons";

interface InputDateProps<T extends FieldValues> extends TextInputProps {
  label: string;
  name: FieldPath<T>;
  control: Control<T>;
  rules?: RegisterOptions<T>;
  errors: FieldErrors<T>;
  clearErrors: UseFormClearErrors<T>;
}

export default function InputDate<T extends FieldValues>({
  label,
  name,
  control,
  rules,
  errors,
  clearErrors,
}: InputDateProps<T>) {
  const [open, setOpen] = useState(false);
  const hasError = !!errors[name];

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  return (
    <View className="mb-4">
      <Text className="mb-1 text-lg font-medium text-gray-700">{label}</Text>

      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, value } }) => (
          <>
            <Pressable
              onPress={() => setOpen(true)}
              className={`flex-row items-center px-3 py-3 border rounded-lg bg-white ${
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
                name="calendar-outline"
                size={20}
                color={hasError ? "#ef4444" : "#9ca3af"}
              />
              <Text className="ml-3 text-base text-gray-800">
                {value ? value : "Select date"}
              </Text>
            </Pressable>

            <DateTimePickerModal
              isVisible={open}
              mode="date"
              maximumDate={yesterday}
              onConfirm={(date) => {
                const [year, month, day] = date
                  .toISOString()
                  .split("T")[0]
                  .split("-");
                const formatted = `${day}-${month}-${year}`;
                onChange(formatted);
                clearErrors(name);
                setOpen(false);
              }}
              onCancel={() => setOpen(false)}
            />
          </>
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
