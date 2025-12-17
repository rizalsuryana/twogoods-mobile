import {
  View,
  Text,
  InputModeOptions,
  TextInput,
  TextInputProps,
} from "react-native";
import React, { forwardRef } from "react";
import { Ionicons } from "@expo/vector-icons";
import Button from "./Button";

interface InputProps extends TextInputProps {
  name: string;
  icon?: keyof typeof Ionicons.glyphMap;
  placeholder?: string;
  typeInput?: InputModeOptions;
  value?: string;
  onChangeText?: (text: string) => void;
  className: string;
  isButton?: boolean;
  classButton?: string;
  labelButton?: string;
  labelButtonColor?: string;
  buttonOnPress?: () => void;
  returnKeyType?: "done" | "search" | "go" | "next" | "send";
  onSubmitEditing?: () => void;
}

function InputBasic(
  {
    name,
    icon,
    placeholder,
    typeInput,
    onChangeText,
    value,
    className,
    isButton = false,
    classButton,
    buttonOnPress,
    labelButton,
    labelButtonColor,
    readOnly,
    returnKeyType,
    onSubmitEditing,
    ...props
  }: InputProps,
  ref: React.Ref<TextInput>
) {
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
        ref={ref}
        readOnly={readOnly}
        inputMode={typeInput}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#d1d5db"
        className="flex-1 text-base text-primary-textprimary"
        onFocus={props.onFocus}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
      />
      {isButton && (
        <Button
          className={`${classButton}`}
          label={`${labelButton}`}
          onPress={() => buttonOnPress}
          labelColor={`${labelButtonColor}`}
        />
      )}
    </View>
  );
}

export default forwardRef<TextInput, InputProps>(InputBasic);
