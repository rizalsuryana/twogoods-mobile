import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import OrderDetailScreen from "../screens/merchant/OrderDetailScreen";
import AddProductScreen from "../screens/merchant/AddProductScreen";
import EditProductScreen from "../screens/merchant/EditProductScreen";
import MerchantTabNavigator from "./MerchantTabNavigation";

const Stack = createNativeStackNavigator();

export default function MerchantStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Tab utama merchant */}
      <Stack.Screen name="MerchantTabs" component={MerchantTabNavigator} />

      {/* Halaman detail */}
      <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
      <Stack.Screen name="AddProduct" component={AddProductScreen} />
      <Stack.Screen name="EditProduct" component={EditProductScreen} />
    </Stack.Navigator>
  );
}
