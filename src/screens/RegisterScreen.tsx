import {
  View,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
} from "react-native";
import React, { useEffect, useState } from "react";
import Button from "../components/Button";
import { RegisterProps } from "../types/navigation";
import { RegisterForm } from "../types/auth";
import { useForm } from "react-hook-form";
import Input from "../components/Input";
import InputPassword from "../components/InputPassword";
import { SafeAreaView } from "react-native-safe-area-context";
import { buttonTabsRegister, TabSignUpEnum } from "../types/ui";
import TabsButton from "../components/TabsButton";
import InputDate from "../components/InputDate";

export default function RegisterScreen({ navigation }: RegisterProps) {
  const [selectedTab, setSelectedTab] = useState<TabSignUpEnum>(
    TabSignUpEnum.Customer
  );

  const {
    control,
    handleSubmit,
    clearErrors,
    getValues,
    formState: { errors },
  } = useForm<RegisterForm>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleOnSubmit = (data: RegisterForm) => {
    console.log("Data : ", data);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <TouchableWithoutFeedback className="" onPress={Keyboard.dismiss}>
        <View className="flex-1 px-10 py-8">
          <View className="">
            <Text className="text-5xl font-openBold text-primary-textprimary">
              Create an account
            </Text>
            <Text className="mt-2 text-base text-secondary-textsecondary">
              {`Let's create your account`}
            </Text>
          </View>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
          >
            <View className="pb-10 mt-10">
              <TabsButton
                buttons={buttonTabsRegister}
                selectedTab={selectedTab}
                setSelectedTab={setSelectedTab}
              />
              {selectedTab === TabSignUpEnum.Customer ? (
                <View className="flex-col gap-5 mt-10">
                  <Input<RegisterForm>
                    name="fullName"
                    label="Full Name"
                    placeholder="Enter your full name"
                    icon="person"
                    control={control}
                    rules={{
                      required: "Name is required",
                      minLength: {
                        value: 3,
                        message: "Input your full name",
                      },
                    }}
                    errors={errors}
                    clearErrors={clearErrors}
                  />
                  <InputPassword<RegisterForm>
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
                  <InputPassword<RegisterForm>
                    name="confirmPassword"
                    label="Confirm Password"
                    placeholder="Enter your password again"
                    icon="lock-closed-outline"
                    control={control}
                    rules={{
                      required: "Password is required",
                      validate: (value) =>
                        value === getValues("password") ||
                        "Password do not match",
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
                  <Input<RegisterForm>
                    name="location"
                    label="Address"
                    placeholder="Enter your address"
                    icon="locate-outline"
                    control={control}
                    rules={{
                      required: "address is required",
                      minLength: {
                        value: 20,
                        message: "Input your complete address",
                      },
                    }}
                    errors={errors}
                    clearErrors={clearErrors}
                  />
                  <InputDate<RegisterForm>
                    label="Birth Date"
                    name="birthdate"
                    control={control}
                    errors={errors}
                    clearErrors={clearErrors}
                    rules={{ required: "Birth date is required" }}
                  />

                  <Button
                    label="Create an Account"
                    onPress={() => handleSubmit(handleOnSubmit)}
                    fullWidth={true}
                    className="mt-2 bg-primary-main !rounded-full"
                  />
                </View>
              ) : (
                <Text className="">Ini Register merchant</Text>
              )}
            </View>
          </ScrollView>
          <View
            className="items-center justify-end"
            style={{
              shadowColor: "#000",
              shadowOpacity: 0.08,
              shadowRadius: 3,
              shadowOffset: { width: 0, height: 1 },
              elevation: 1,
            }}
          >
            <View className="flex-row items-center">
              <Text className="text-lg text-secondary-textsecondary">
                Already have an account ?
              </Text>
              <Button
                label="Log In"
                className=""
                labelColor="text-primary-main"
                onPress={() => navigation.navigate("Login")}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
