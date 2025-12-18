import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import CustomerOrdersScreen from "../screens/customer/CustomerOrderScreen";
import CustomerProfileScreen from "../screens/customer/CustomerProfileScreen";
import ChangePasswordScreen from "../screens/merchant/ChangePasswordScreen";
import EditUserProfileScreen from "../screens/merchant/EditUserProfileScreen";
import MainTabNavigator from "./MainTabNavigator";
import CustomerOrderDetailScreen from "../screens/customer/CustomerOrderDetailScreen";
import OrderDetailScreen from "../screens/merchant/OrderDetailScreen";
import EditCustomerProfileScreen from "../screens/customer/EditProfileCustomer";

const Stack = createNativeStackNavigator();

export default function CustomerStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Tab utama customer */}
      <Stack.Screen name="CustomerTabs" component={MainTabNavigator} />

      {/* Profile */}
      <Stack.Screen name="CustomerProfile" component={CustomerProfileScreen} />
      <Stack.Screen name="EditUserProfile" component={EditUserProfileScreen} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />

      {/* Orders */}
      <Stack.Screen name="CustomerOrders" component={CustomerOrdersScreen} />
      <Stack.Screen
        name="CustomerOrderDetail"
        component={CustomerOrderDetailScreen}
      />
      <Stack.Screen
        name="EditCustomerProfile"
        component={EditCustomerProfileScreen}
      />
    </Stack.Navigator>
  );
}
