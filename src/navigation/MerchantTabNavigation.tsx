import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import MerchantDashboardScreen from "../screens/merchant/MerchantDashboardScreen";

import React from "react";
import MerchantProfileScreen from "../screens/merchant/MerchantProfileScreen";
import OrderListScreen from "../screens/merchant/OrderListScreen";
import ProductListScreen from "../screens/merchant/ProductListScreen";

const Tab = createBottomTabNavigator();

export default function MerchantTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#6C63FF",
        tabBarInactiveTintColor: "#8E8E93",
        tabBarStyle: {
          backgroundColor: "white",
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopWidth: 0,
          elevation: 10,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: any = "home-outline";

          if (route.name === "Dashboard") iconName = "home-outline";
          if (route.name === "Products") iconName = "cube-outline";
          if (route.name === "Order") iconName = "receipt-outline";
          if (route.name === "Profile") iconName = "person-outline";

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={MerchantDashboardScreen} />
      <Tab.Screen name="Products" component={ProductListScreen} />
      <Tab.Screen name="Order" component={OrderListScreen} />
      <Tab.Screen name="Profile" component={MerchantProfileScreen} />
    </Tab.Navigator>
  );
}
