import {
  View,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import Button from "../../components/Button";
import { RegisterProps } from "../../types/navigation";
import { RegisterForm, Role } from "../../types/auth";
import { useForm } from "react-hook-form";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Input from "../../components/Input";
import InputPassword from "../../components/InputPassword";
import { SafeAreaView } from "react-native-safe-area-context";
import { buttonTabsRegister, TabSignUpEnum } from "../../types/ui";
import TabsButton from "../../components/TabsButton";
import { getRegisterErrorMsg } from "../../utils/helper";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setError, setLoading } from "../../store/slice/uiSlice";
import { register } from "../../services/auth.service";
import { setLogin } from "../../store/slice/authSlice";

export default function RegisterScreen({ navigation }: RegisterProps) {
  const [selectedTab, setSelectedTab] = useState<TabSignUpEnum>(
    TabSignUpEnum.Customer
  );
  const loading = useAppSelector((state) => state.ui.isLoading);

  const dispatch = useAppDispatch();

  const {
    control,
    handleSubmit,
    clearErrors,
    reset,
    getValues,
    watch,
    formState: { errors },
  } = useForm<RegisterForm>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      location: "",
      nik: "",
    },
  });

  const handleOnSubmit = async (data: RegisterForm, whoIs: Role) => {
    try {
      dispatch(setLoading(true));
      const response = await register(data, whoIs);

      const { user } = response;
      dispatch(setLogin(user));
    } catch (error: any) {
      const errorMsg = getRegisterErrorMsg(error);

      dispatch(setError(errorMsg));
      Alert.alert("Register Failed", errorMsg);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleResetForm = () => {
    reset();
  };

  const pw = watch("password");

  return (
    <SafeAreaView className="flex-1 pb-10 bg-white">
      <TouchableWithoutFeedback className="" onPress={Keyboard.dismiss}>
        <KeyboardAwareScrollView
          enableOnAndroid={true}
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={120}
          contentContainerStyle={{ padding: 20 }}
        >
          <View className="flex-1 px-5 py-8">
            <View className="">
              <Text className="text-5xl font-openBold text-primary-textprimary">
                Create an account
              </Text>
              <Text className="mt-2 text-base text-secondary-textsecondary">
                {`Let's create your account`}
              </Text>
            </View>

            <View className="pb-10 mt-10">
              <TabsButton
                buttons={buttonTabsRegister}
                selectedTab={selectedTab}
                setSelectedTab={setSelectedTab}
                resetForm={handleResetForm}
              />
              {selectedTab === TabSignUpEnum.Customer ? (
                <View className="flex-col flex-1 gap-3 mt-10">
                  <View
                    className="gap-5 px-4 py-5 bg-white rounded-2xl border-t-gray-400"
                    style={{
                      shadowColor: "#000",
                      shadowOpacity: 0.08,
                      shadowRadius: 5,
                      shadowOffset: { width: 0, height: 0 },
                      elevation: 2,
                    }}
                  >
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
                    <Input<RegisterForm>
                      name="email"
                      label="Email"
                      placeholder="Enter your Email"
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
                            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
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
                            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
                          message:
                            "Password must contain 1 lowercase, 1 uppercase, numbers, special characters, and at least 8 characters",
                        },
                      }}
                      errors={errors}
                      clearErrors={clearErrors}
                    />
                  </View>

                  <Button
                    loading={loading}
                    label="Create an Account"
                    onPress={handleSubmit((data) =>
                      handleOnSubmit(data, "CUSTOMER")
                    )}
                    fullWidth={true}
                    className="mt-2 bg-primary-main !rounded-full"
                  />
                </View>
              ) : (
                <View className="flex-col flex-1 gap-3 mt-10">
                  <View
                    className="gap-5 px-4 py-5 bg-white rounded-2xl border-t-gray-400"
                    style={{
                      shadowColor: "#000",
                      shadowOpacity: 0.08,
                      shadowRadius: 5,
                      shadowOffset: { width: 0, height: 0 },
                      elevation: 2,
                    }}
                  >
                    <Input<RegisterForm>
                      name="nik"
                      label="Identity Number (KTP/SIM)"
                      placeholder="Enter your Identiti Number"
                      icon="person"
                      typeInput="numeric"
                      control={control}
                      rules={{
                        required: "ID is required",
                        minLength: {
                          value: 10,
                          message: "Input your full id number",
                        },
                        pattern: {
                          value: /^\d+$/,
                          message: "input must be number",
                        },
                      }}
                      errors={errors}
                      clearErrors={clearErrors}
                    />
                    <Input<RegisterForm>
                      name="fullName"
                      label="Merchant Name"
                      placeholder="Enter your Merchant Names"
                      icon="storefront-outline"
                      control={control}
                      rules={{
                        required: "Merchant names is required",
                        minLength: {
                          value: 5,
                          message: "Input your Merchant names",
                        },
                      }}
                      errors={errors}
                      clearErrors={clearErrors}
                    />
                    <Input<RegisterForm>
                      name="email"
                      label="Email"
                      placeholder="Enter your Email"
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
                            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
                          message:
                            "Password must contain 1 lowercase, 1 uppercase, numbers, special characters, and at least 8 characters",
                        },
                      }}
                      errors={errors}
                      clearErrors={clearErrors}
                    />
                    <InputPassword
                      name="confirmPassword"
                      label="Confirm Password"
                      placeholder="Enter your password again"
                      icon="lock-closed-outline"
                      control={control}
                      rules={{
                        required: "Password is required",
                        validate: (value) =>
                          value === pw || "Password do not match",
                        pattern: {
                          value:
                            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
                          message:
                            "Password must contain 1 lowercase, 1 uppercase, numbers, special characters, and at least 8 characters",
                        },
                      }}
                      errors={errors}
                      clearErrors={clearErrors}
                    />
                    <Input<RegisterForm>
                      name="location"
                      label="Address of Store"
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
                  </View>
                  <Button
                    loading={loading}
                    label="Create an Account"
                    onPress={handleSubmit((data) =>
                      handleOnSubmit(data, "MERCHANT")
                    )}
                    fullWidth={true}
                    className="mt-2 bg-primary-main !rounded-full"
                  />
                </View>
              )}
            </View>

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
        </KeyboardAwareScrollView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
