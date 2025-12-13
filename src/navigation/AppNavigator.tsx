import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import MainTabNavigator from "./MainTabNavigator";
import { useAppSelector } from "../store/hooks";
import { RootState } from "../store/store";
import MainStackNavigator from "./MainStackNavigator";
import React from "react";
import MerchantStackNavigator from "./MerchantStackNavigator";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { isLogin, role } = useAppSelector((state: RootState) => state.auth);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLogin ? (
        role === "merchant" ? (
          <Stack.Screen name="MerchantStack" component={MerchantStackNavigator} />
        ) : (
          <Stack.Screen name="MainStack" component={MainStackNavigator} />
        )
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

