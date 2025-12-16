import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import OrderDetailScreen from "../screens/merchant/OrderDetailScreen";
import AddProductScreen from "../screens/merchant/AddProductScreen";
import EditProductScreen from "../screens/merchant/EditProductScreen";
import MerchantTabNavigator from "./MerchantTabNavigation";
import OrderListScreen from "../screens/merchant/OrderListScreen";

import EditUserProfileScreen from "../screens/merchant/EditUserProfileScreen";
import ChangePasswordScreen from "../screens/merchant/ChangePasswordScreen";
import EditMerchantProfileScreen from "../screens/merchant/EditMerchantProfileScreen";
import UploadKtpScreen from "../screens/merchant/UploadKtpScreen";

const Stack = createNativeStackNavigator();

export default function MerchantStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Tab utama merchant */}
      <Stack.Screen name="MerchantTabs" component={MerchantTabNavigator} />

      {/* Order */}
      <Stack.Screen name="Order" component={OrderListScreen} />
      <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />

      {/* Product */}
      <Stack.Screen name="AddProduct" component={AddProductScreen} />
      <Stack.Screen name="EditProduct" component={EditProductScreen} />

      {/* Profile-related screens */}
      <Stack.Screen name="EditUserProfile" component={EditUserProfileScreen} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
      <Stack.Screen
        name="EditMerchantProfile"
        component={EditMerchantProfileScreen}
      />
      <Stack.Screen name="UploadKtp" component={UploadKtpScreen} />
    </Stack.Navigator>
  );
}
