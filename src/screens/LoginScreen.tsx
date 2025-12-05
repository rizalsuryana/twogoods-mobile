import { View, Text, TouchableWithoutFeedback, Keyboard } from "react-native";
import React from "react";
import { useForm } from "react-hook-form";
import Input from "../components/Input";
import { LoginForm } from "../types/auth";
import Button from "../components/Button";
import InputPassword from "../components/InputPassword";
import { LoginProps } from "../types/navigation";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen({ navigation }: LoginProps) {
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

  const handleOnSubmit = (data: LoginForm) => {
    console.log("Data : ", data);
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-bgmain">
      <TouchableWithoutFeedback className="" onPress={Keyboard.dismiss}>
        <View className="flex-1 p-10 bg-white">
          <View>
            <Text className="text-4xl font-openBold text-primary-textprimary">
              Login to your account
            </Text>
            <Text className="mt-2 text-base text-secondary-textsecondary">
              It's greet to see you again
            </Text>
          </View>
          <View className="flex-col gap-5 mt-10">
            <Input<LoginForm>
              name="email"
              label="Email"
              placeholder="Enter your email address"
              icon="mail-outline"
              control={control}
              rules={{
                required: "Email is required",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "Invalid email",
                },
              }}
              errors={errors}
              clearErrors={clearErrors}
            />
            <InputPassword<LoginForm>
              name="password"
              label="Password"
              placeholder="Enter your password"
              icon="lock-closed-outline"
              control={control}
              rules={{
                required: "Password is required",
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must contain 1 lowercase, 1 uppercase, numbers, special characters, and at least 8 characters",
                },
              }}
              errors={errors}
              clearErrors={clearErrors}
            />
            <Button
              label="Login"
              onPress={() => handleSubmit(handleOnSubmit)}
              fullWidth={true}
              className="mt-10 rounded-lg bg-primary-main"
            />
          </View>
          <View className="items-center justify-end flex-1 ">
            <View className="flex-row items-center ">
              <Text className="text-lg text-secondary-textsecondary">
                Don't have an account ?
              </Text>
              <Button
                label="Let's Join"
                className=""
                labelColor="text-primary-main"
                onPress={() => navigation.navigate("Register")}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
