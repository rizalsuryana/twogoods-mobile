import { View, Text, TouchableWithoutFeedback, Keyboard } from "react-native";
import React from "react";
import { useForm } from "react-hook-form";
import Input from "../components/Input";
import { LoginForm } from "../types/auth";

export default function LoginScreen() {
  const {
    control,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm<LoginForm>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <TouchableWithoutFeedback className="" onPress={Keyboard.dismiss}>
      <View className="flex-1 p-10 bg-primary-bgmain">
        <View>
          <Text className="text-4xl font-openBold text-primary-textprimary">
            Login to your account
          </Text>
          <Text className="mt-2 text-base text-secondary-textsecondary">
            It's greet to see you again
          </Text>
        </View>
        <View>
          <Input<LoginForm>
            name="email"
            label="Email"
            placeholder="Enter your email address"
            icon="mail-outline"
            control={control}
            errors={errors}
            clearErrors={clearErrors}
          />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
