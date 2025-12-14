import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MerchantStackParamList } from "../types/navigation";
import MerchantDashboardScreen from "../screens/merchant/MerchantDashboardScreen";
import React from "react";

const Stack = createNativeStackNavigator<MerchantStackParamList>();

export default function MerchantStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MerchantDashboard" component={MerchantDashboardScreen} />
    </Stack.Navigator>
  );
}
