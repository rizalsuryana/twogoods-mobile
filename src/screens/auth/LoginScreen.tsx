import {
  View,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  Image,
} from "react-native";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Input from "../../components/Input";
import { LoginForm } from "../../types/auth";
import Button from "../../components/Button";
import InputPassword from "../../components/InputPassword";
import { LoginProps } from "../../types/navigation";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setError, setLoading } from "../../store/slice/uiSlice";
import { login } from "../../services/auth.service";
import { buttonTabsRegister, TabSignUpEnum } from "../../types/ui";
import TabsButton from "../../components/TabsButton";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { setLogin } from "../../store/slice/authSlice";
import { getLoginErrorMsg } from "../../utils/helper";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen({ navigation }: LoginProps) {
  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.ui.isLoading);
  const [selectedTab, setSelectedTab] = useState<TabSignUpEnum>(
    TabSignUpEnum.Customer
  );

  const {
    control,
    handleSubmit,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm<LoginForm>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleOnSubmit = async (
    data: LoginForm,
    whoIs: "customer" | "merchant"
  ) => {
    try {
      dispatch(setLoading(true));
      const response = await login(data, whoIs);

      const { user } = response;
      dispatch(setLogin({ user }));
    } catch (error: any) {
      const errorMsg = getLoginErrorMsg(error);

      dispatch(setError(errorMsg));
      Alert.alert("Login Failed.", errorMsg);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleResetForm = () => {
    reset();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <TouchableWithoutFeedback className="" onPress={Keyboard.dismiss}>
        <KeyboardAwareScrollView
          enableOnAndroid={true}
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={120}
          contentContainerStyle={{ padding: 20 }}
        >
          <View className="flex-1 p-10 ">
            <View>
              <Text className="text-4xl font-openBold text-primary-textprimary">
                Login to your account
              </Text>
              <Text className="mt-2 text-base text-secondary-textsecondary">
                It's greet to see you again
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
                <View className="">
                  <View className="items-center">
                    <Image
                      source={require("../../../assets/login-customer.png")}
                      style={{ width: 200, height: 200 }}
                      resizeMode="contain"
                      className=""
                    />
                  </View>
                  <View className="flex-col gap-5 ">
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
                      }}
                      errors={errors}
                      clearErrors={clearErrors}
                      onSubmitEditing={handleSubmit((data) =>
                        handleOnSubmit(data, "customer")
                      )}
                    />
                    <Button
                      loading={loading}
                      label="Login"
                      onPress={handleSubmit((data) =>
                        handleOnSubmit(data, "customer")
                      )}
                      fullWidth={true}
                      className="mt-10 rounded-lg bg-primary-main"
                      leftIcon={{
                        lib: Ionicons,
                        name: "bag-handle-outline",
                      }}
                    />
                  </View>
                </View>
              ) : (
                <View className="">
                  <View className="items-center my-3 mb-10">
                    <Image
                      source={require("../../../assets/login-merchant.png")}
                      style={{ width: 200, height: 150 }}
                      resizeMode="stretch"
                      className="rounded-tl-[3rem] rounded-br-[3rem] bg-slate-400"
                    />
                  </View>
                  <View className="flex-col gap-5 ">
                    <Input<LoginForm>
                      name="email"
                      label="Merchant Email"
                      placeholder="Enter your merchant email address"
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
                      onSubmitEditing={handleSubmit((data) =>
                        handleOnSubmit(data, "merchant")
                      )}
                      rules={{
                        required: "Password is required",
                      }}
                      errors={errors}
                      clearErrors={clearErrors}
                    />
                    <Button
                      label="Login"
                      onPress={handleSubmit((data) =>
                        handleOnSubmit(data, "merchant")
                      )}
                      fullWidth={true}
                      className="mt-10 rounded-lg bg-primary-main"
                      leftIcon={{
                        lib: Ionicons,
                        name: "storefront-outline",
                      }}
                    />
                  </View>
                </View>
              )}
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
        </KeyboardAwareScrollView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
