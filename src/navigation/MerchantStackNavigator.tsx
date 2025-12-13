import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MerchantStackParamList } from "../types/navigation";
import MerchantHomeScreen from "../screens/merchant/MerchantHomeScreen";
import React from "react";

const Stack = createNativeStackNavigator<MerchantStackParamList>();

export default function MerchantStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MerchantHome" component={MerchantHomeScreen} />
    </Stack.Navigator>
  );
}